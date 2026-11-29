/**
 * Authentication Service
 * 
 * Orchestrates the complete OAuth2 flow:
 * 1. Generates Auth URL
 * 2. Opens the browser
 * 3. Captures the Auth Code via local server
 * 4. Exchanges the code for Access/Refresh Tokens
 * 5. Fetches the User Profile from Google
 */

import * as vscode from 'vscode';
import { Logger } from '../../core/utils/logger';
import { OAUTH, PERSONAL_EMAIL_DOMAINS } from '../../core/constants/app.constants';
import { OAuthServer } from './oauth.server';
import { I18nService } from '../../i18n/i18n.service';
import { HttpUtils } from '../../core/network/http.utils';

export interface OAuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  scopes: string[];
}

export interface UserProfile {
  email: string;
  name: string;
  picture?: string;
}

interface OAuthTokenResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  scope?: string;
}

export class OAuthRefreshError extends Error {
  constructor(readonly oauthError: string, readonly status: number) {
    super(`Google token refresh failed (${status}: ${oauthError}).`);
  }
}

export class AuthService {
  /**
   * Initiates the Google OAuth login process.
   * @returns Tokens and User Profile, or throws an error if authentication fails.
   */
  async login(loginHint?: string): Promise<{ tokens: OAuthTokens; profile: UserProfile }> {
    const server = new OAuthServer();
    
    try {
      // 1. Start the temporary callback server
      const port = await server.start();
      const redirectUri = `http://localhost:${port}${OAUTH.REDIRECT_PATH}`;

      // 2. Build the precise OAuth URL
      const authUrl = new URL(OAUTH.AUTH_URL);
      authUrl.searchParams.append('client_id', OAUTH.CLIENT_ID);
      authUrl.searchParams.append('redirect_uri', redirectUri);
      authUrl.searchParams.append('response_type', 'code');
      authUrl.searchParams.append('scope', OAUTH.SCOPES.join(' '));
      authUrl.searchParams.append('access_type', 'offline');
      
      // Force consent to guarantee we get a refresh_token every time
      authUrl.searchParams.append('prompt', 'consent'); 
      authUrl.searchParams.append('include_granted_scopes', 'true');
      if (loginHint) {authUrl.searchParams.append('login_hint', loginHint);}

      // 3. Open the user's default browser
      Logger.getInstance().info(`Opening browser for OAuth on port ${port}...`);
      await vscode.env.openExternal(vscode.Uri.parse(authUrl.toString()));

      // 4. Wait for the user to complete the flow and capture the code
      const code = await server.waitForAuthCode();
      Logger.getInstance().info('OAuth code received successfully.');

      // 5. Exchange the authorization code for tokens
      const tokens = await this.exchangeCodeForTokens(code, redirectUri);
      
      // 6. Fetch basic user info (Email, Name)
      const profile = await this.fetchUserProfile(tokens.accessToken);
      if (PERSONAL_EMAIL_DOMAINS.some(domain => profile.email.toLowerCase().endsWith(domain)) && !tokens.scopes.includes(OAUTH.AICODE_SCOPE)) {
        throw new Error(I18nService.getInstance().t('authService.missingPermissions'));
      }

      Logger.getInstance().info(`Successfully authenticated user: ${profile.email}`);

      return { tokens, profile };
      
    } catch (error) {
      Logger.getInstance().error('Login flow failed', error);
      throw error;
    }
  }

  /**
   * Swaps the short-lived authorization code for actual tokens.
   */
  private async exchangeCodeForTokens(code: string, redirectUri: string): Promise<OAuthTokens> {
    const body = new URLSearchParams({
      client_id: OAUTH.CLIENT_ID,
      client_secret: OAUTH.CLIENT_SECRET,
      code,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code'
    });

    try {
      const response = await HttpUtils.request(OAUTH.TOKEN_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: body.toString(),
        timeoutMs: 12000
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Token exchange failed: ${response.status} - ${errorText}`);
      }

      const data = await response.json<OAuthTokenResponse>();
      
      if (!data.refresh_token) {
        const i18n = I18nService.getInstance();
        throw new Error(i18n.t('authService.noRefreshToken'));
      }
      if (typeof data.access_token !== 'string' || !data.access_token || typeof data.expires_in !== 'number' || !Number.isFinite(data.expires_in) || data.expires_in <= 0) {
        throw new Error('Token exchange returned invalid credentials.');
      }

      return {
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
        expiresIn: data.expires_in,
        scopes: await this.readGrantedScopes(data.access_token, data.scope)
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Authentication token exchange failed: ${message}`);
    }
  }

  /**
   * Refreshes an expired access token using the stored refresh token.
   */
  async refreshAccessToken(refreshToken: string): Promise<OAuthTokens> {
    const body = new URLSearchParams({
      client_id: OAUTH.CLIENT_ID,
      client_secret: OAUTH.CLIENT_SECRET,
      refresh_token: refreshToken,
      grant_type: 'refresh_token'
    });

    try {
      const response = await HttpUtils.request(OAUTH.TOKEN_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: body.toString(),
        timeoutMs: 12000
      });

      if (!response.ok) {
        let oauthError = 'unknown_error';
        try {
          const data = await response.json<{ error?: unknown }>();
          if (typeof data.error === 'string') {oauthError = data.error;}
        } catch { /* status remains available even if the error body is malformed */ }
        throw new OAuthRefreshError(oauthError, response.status);
      }

      const data = await response.json<OAuthTokenResponse>();
      if (typeof data.access_token !== 'string' || !data.access_token || typeof data.expires_in !== 'number' || !Number.isFinite(data.expires_in) || data.expires_in <= 0) {
        throw new Error('Token refresh returned invalid credentials.');
      }
      
      return {
        accessToken: data.access_token,
        refreshToken: data.refresh_token || refreshToken,
        expiresIn: data.expires_in,
        scopes: await this.readGrantedScopes(data.access_token, data.scope)
      };
    } catch (error) {
      Logger.getInstance().error('Error refreshing token', error);
      if (error instanceof OAuthRefreshError) {throw error;}
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Failed to refresh token: ${message}`);
    }
  }

  /** Never infer a grant from the requested scopes or from saved account metadata. */
  private async readGrantedScopes(accessToken: string, scope: unknown): Promise<string[]> {
    if (typeof scope !== 'string') {
      const url = new URL(OAUTH.TOKEN_INFO_URL);
      url.searchParams.set('access_token', accessToken);
      const response = await HttpUtils.request(url.toString(), { timeoutMs: 12000 });
      if (!response.ok) {throw new Error(`Could not verify Google permissions: ${response.status}`);}
      scope = (await response.json<{ scope?: unknown }>()).scope;
      if (typeof scope !== 'string') {throw new Error('Google did not return the granted permissions.');}
    }
    return [...new Set((scope as string).split(/\s+/).filter(Boolean))];
  }

  /**
   * Fetches the user's profile information from Google.
   */
  async fetchUserProfile(accessToken: string): Promise<UserProfile> {
    try {
      const response = await HttpUtils.request(OAUTH.USERINFO_URL, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        },
        timeoutMs: 12000
      });

      if (!response.ok) {
        throw new Error(`Profile fetch failed: ${response.status}`);
      }

      const data = await response.json<Partial<UserProfile>>();
      
      if (!data.email) {
        const i18n = I18nService.getInstance();
        throw new Error(i18n.t('authService.noEmail'));
      }

      return {
        email: data.email,
        name: data.name || data.email.split('@')[0], // Fallback if name is empty
        picture: data.picture
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Could not retrieve user profile: ${message}`);
    }
  }
}
