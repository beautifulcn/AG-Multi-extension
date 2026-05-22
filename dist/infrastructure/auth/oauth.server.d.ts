/**
 * OAuth Local Server
 *
 * Spins up a temporary local HTTP server to receive the OAuth2 callback
 * from Google. It tries a list of ports sequentially until it finds an open one.
 * Once the code is received, it serves a stylized success HTML page and closes.
 */
export declare class OAuthServer {
    private server;
    private currentPort;
    /**
     * Starts the server on the first available port from the configured list.
     * @returns The port number the server is listening on.
     */
    start(): Promise<number>;
    /**
     * Listens for the OAuth callback request and extracts the authorization code.
     * Resolves when the code is received, or rejects if it times out.
     * Automatically closes the server upon completion.
     */
    waitForAuthCode(timeoutMs?: number): Promise<string>;
    /**
     * Recursively tries ports until it successfully binds.
     */
    private listenOnAvailablePort;
    /**
     * Generates a beautifully styled HTML response page that aligns with the extension's theme.
     */
    private getHtmlResponse;
}
//# sourceMappingURL=oauth.server.d.ts.map