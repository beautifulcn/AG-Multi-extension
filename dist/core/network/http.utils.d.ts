/**
 * HTTP / Proxy Utilities
 *
 * Provides robust HTTP request capabilities with automatic proxy detection:
 * 1. VS Code settings: http.proxy
 * 2. Environment variables: HTTPS_PROXY, HTTP_PROXY, ALL_PROXY
 * 3. Windows Registry: HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings
 * 4. Fallback port scanning: 10808, 7890, 10809, 1080
 *
 * Implemented using Node.js built-in 'http' and 'https' modules (CONNECT tunneling).
 * Zero external npm dependencies.
 */
export interface HttpResponse {
    status: number;
    statusText: string;
    headers: Record<string, string | string[] | undefined>;
    text(): Promise<string>;
    json<T = any>(): Promise<T>;
    ok: boolean;
}
export interface HttpRequestOptions {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    timeoutMs?: number;
}
export declare class HttpUtils {
    private static cachedProxyUrl;
    /**
     * Detects the best proxy URL to use.
     */
    static getProxyUrl(): string | null;
    /**
     * Clears the cached proxy URL so it can be re-detected.
     */
    static clearProxyCache(): void;
    /**
     * Executes an HTTP/HTTPS request, automatically routing through proxy if available.
     */
    static request(targetUrl: string, options?: HttpRequestOptions): Promise<HttpResponse>;
    /**
     * Makes a direct HTTPS / HTTP request without proxy.
     */
    private static requestDirect;
    /**
     * Makes an HTTPS request tunneled through an HTTP CONNECT proxy.
     */
    private static requestViaProxy;
}
//# sourceMappingURL=http.utils.d.ts.map