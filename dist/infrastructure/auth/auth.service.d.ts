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
export declare class OAuthRefreshError extends Error {
    readonly oauthError: string;
    readonly status: number;
    constructor(oauthError: string, status: number);
}
export declare class AuthService {
    /**
     * Initiates the Google OAuth login process.
     * @returns Tokens and User Profile, or throws an error if authentication fails.
     */
    login(loginHint?: string): Promise<{
        tokens: OAuthTokens;
        profile: UserProfile;
    }>;
    /**
     * Swaps the short-lived authorization code for actual tokens.
     */
    private exchangeCodeForTokens;
    /**
     * Refreshes an expired access token using the stored refresh token.
     */
    refreshAccessToken(refreshToken: string): Promise<OAuthTokens>;
    /** Never infer a grant from the requested scopes or from saved account metadata. */
    private readGrantedScopes;
    /**
     * Fetches the user's profile information from Google.
     */
    fetchUserProfile(accessToken: string): Promise<UserProfile>;
}
//# sourceMappingURL=auth.service.d.ts.map