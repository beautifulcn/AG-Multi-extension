"use strict";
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
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = exports.OAuthRefreshError = void 0;
const vscode = __importStar(require("vscode"));
const logger_1 = require("../../core/utils/logger");
const app_constants_1 = require("../../core/constants/app.constants");
const oauth_server_1 = require("./oauth.server");
const i18n_service_1 = require("../../i18n/i18n.service");
const http_utils_1 = require("../../core/network/http.utils");
class OAuthRefreshError extends Error {
    oauthError;
    status;
    constructor(oauthError, status) {
        super(`Google token refresh failed (${status}: ${oauthError}).`);
        this.oauthError = oauthError;
        this.status = status;
    }
}
exports.OAuthRefreshError = OAuthRefreshError;
class AuthService {
    /**
     * Initiates the Google OAuth login process.
     * @returns Tokens and User Profile, or throws an error if authentication fails.
     */
    async login(loginHint) {
        const server = new oauth_server_1.OAuthServer();
        try {
            // 1. Start the temporary callback server
            const port = await server.start();
            const redirectUri = `http://localhost:${port}${app_constants_1.OAUTH.REDIRECT_PATH}`;
            // 2. Build the precise OAuth URL
            const authUrl = new URL(app_constants_1.OAUTH.AUTH_URL);
            authUrl.searchParams.append('client_id', app_constants_1.OAUTH.CLIENT_ID);
            authUrl.searchParams.append('redirect_uri', redirectUri);
            authUrl.searchParams.append('response_type', 'code');
            authUrl.searchParams.append('scope', app_constants_1.OAUTH.SCOPES.join(' '));
            authUrl.searchParams.append('access_type', 'offline');
            // Force consent to guarantee we get a refresh_token every time
            authUrl.searchParams.append('prompt', 'consent');
            authUrl.searchParams.append('include_granted_scopes', 'true');
            if (loginHint) {
                authUrl.searchParams.append('login_hint', loginHint);
            }
            // 3. Open the user's default browser
            logger_1.Logger.getInstance().info(`Opening browser for OAuth on port ${port}...`);
            await vscode.env.openExternal(vscode.Uri.parse(authUrl.toString()));
            // 4. Wait for the user to complete the flow and capture the code
            const code = await server.waitForAuthCode();
            logger_1.Logger.getInstance().info('OAuth code received successfully.');
            // 5. Exchange the authorization code for tokens
            const tokens = await this.exchangeCodeForTokens(code, redirectUri);
            // 6. Fetch basic user info (Email, Name)
            const profile = await this.fetchUserProfile(tokens.accessToken);
            if (app_constants_1.PERSONAL_EMAIL_DOMAINS.some(domain => profile.email.toLowerCase().endsWith(domain)) && !tokens.scopes.includes(app_constants_1.OAUTH.AICODE_SCOPE)) {
                throw new Error(i18n_service_1.I18nService.getInstance().t('authService.missingPermissions'));
            }
            logger_1.Logger.getInstance().info(`Successfully authenticated user: ${profile.email}`);
            return { tokens, profile };
        }
        catch (error) {
            logger_1.Logger.getInstance().error('Login flow failed', error);
            throw error;
        }
    }
    /**
     * Swaps the short-lived authorization code for actual tokens.
     */
    async exchangeCodeForTokens(code, redirectUri) {
        const body = new URLSearchParams({
            client_id: app_constants_1.OAUTH.CLIENT_ID,
            client_secret: app_constants_1.OAUTH.CLIENT_SECRET,
            code,
            redirect_uri: redirectUri,
            grant_type: 'authorization_code'
        });
        try {
            const response = await http_utils_1.HttpUtils.request(app_constants_1.OAUTH.TOKEN_URL, {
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
            const data = await response.json();
            if (!data.refresh_token) {
                const i18n = i18n_service_1.I18nService.getInstance();
                throw new Error(i18n.t('authService.noRefreshToken'));
            }
            if (typeof data.access_token !== 'string' || !data.access_token || !Number.isFinite(data.expires_in) || data.expires_in <= 0) {
                throw new Error('Token exchange returned invalid credentials.');
            }
            return {
                accessToken: data.access_token,
                refreshToken: data.refresh_token,
                expiresIn: data.expires_in,
                scopes: await this.readGrantedScopes(data.access_token, data.scope)
            };
        }
        catch (error) {
            throw new Error(`Authentication token exchange failed: ${error.message}`);
        }
    }
    /**
     * Refreshes an expired access token using the stored refresh token.
     */
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams({
            client_id: app_constants_1.OAUTH.CLIENT_ID,
            client_secret: app_constants_1.OAUTH.CLIENT_SECRET,
            refresh_token: refreshToken,
            grant_type: 'refresh_token'
        });
        try {
            const response = await http_utils_1.HttpUtils.request(app_constants_1.OAUTH.TOKEN_URL, {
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
                    const data = await response.json();
                    if (typeof data.error === 'string') {
                        oauthError = data.error;
                    }
                }
                catch { /* status remains available even if the error body is malformed */ }
                throw new OAuthRefreshError(oauthError, response.status);
            }
            const data = await response.json();
            if (typeof data.access_token !== 'string' || !data.access_token || !Number.isFinite(data.expires_in) || data.expires_in <= 0) {
                throw new Error('Token refresh returned invalid credentials.');
            }
            return {
                accessToken: data.access_token,
                refreshToken: data.refresh_token || refreshToken,
                expiresIn: data.expires_in,
                scopes: await this.readGrantedScopes(data.access_token, data.scope)
            };
        }
        catch (error) {
            logger_1.Logger.getInstance().error('Error refreshing token', error);
            if (error instanceof OAuthRefreshError) {
                throw error;
            }
            throw new Error(`Failed to refresh token: ${error.message}`);
        }
    }
    /** Never infer a grant from the requested scopes or from saved account metadata. */
    async readGrantedScopes(accessToken, scope) {
        if (typeof scope !== 'string') {
            const url = new URL(app_constants_1.OAUTH.TOKEN_INFO_URL);
            url.searchParams.set('access_token', accessToken);
            const response = await http_utils_1.HttpUtils.request(url.toString(), { timeoutMs: 12000 });
            if (!response.ok) {
                throw new Error(`Could not verify Google permissions: ${response.status}`);
            }
            scope = (await response.json()).scope;
            if (typeof scope !== 'string') {
                throw new Error('Google did not return the granted permissions.');
            }
        }
        return [...new Set(scope.split(/\s+/).filter(Boolean))];
    }
    /**
     * Fetches the user's profile information from Google.
     */
    async fetchUserProfile(accessToken) {
        try {
            const response = await http_utils_1.HttpUtils.request(app_constants_1.OAUTH.USERINFO_URL, {
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                },
                timeoutMs: 12000
            });
            if (!response.ok) {
                throw new Error(`Profile fetch failed: ${response.status}`);
            }
            const data = await response.json();
            if (!data.email) {
                const i18n = i18n_service_1.I18nService.getInstance();
                throw new Error(i18n.t('authService.noEmail'));
            }
            return {
                email: data.email,
                name: data.name || data.email.split('@')[0], // Fallback if name is empty
                picture: data.picture
            };
        }
        catch (error) {
            throw new Error(`Could not retrieve user profile: ${error.message}`);
        }
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map