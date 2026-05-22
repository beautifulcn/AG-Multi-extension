/**
 * API Client Base
 *
 * Centralizes HTTP requests with the proper Antigravity User-Agent and headers.
 * Uses native fetch API (available in modern VS Code / Node.js).
 */
interface ApiRequestOptions {
    method?: string;
    headers?: Record<string, string>;
    body?: any;
    accessToken?: string;
}
export declare class ApiClient {
    /**
     * Constructs the required Antigravity User-Agent based on OS.
     */
    private static getUserAgent;
    /**
     * Performs an HTTP request with standard Antigravity headers.
     */
    static request<T>(url: string, options?: ApiRequestOptions): Promise<T>;
}
export {};
//# sourceMappingURL=api.client.d.ts.map