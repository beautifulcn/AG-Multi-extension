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
}
export interface UserProfile {
    email: string;
    name: string;
    picture?: string;
}
export declare class AuthService {
    /**
     * Initiates the Google OAuth login process.
     * @returns Tokens and User Profile, or throws an error if authentication fails.
     */
    login(): Promise<{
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
    /**
     * Fetches the user's profile information from Google.
     */
    private fetchUserProfile;
}
//# sourceMappingURL=auth.service.d.ts.map