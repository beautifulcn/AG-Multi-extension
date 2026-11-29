"use strict";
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
exports.HttpUtils = void 0;
const http = __importStar(require("http"));
const https = __importStar(require("https"));
const url_1 = require("url");
const child_process_1 = require("child_process");
const vscode = __importStar(require("vscode"));
const logger_1 = require("../utils/logger");
class HttpUtils {
    static cachedProxyUrl = undefined;
    /**
     * Detects the best proxy URL to use.
     */
    static getProxyUrl() {
        if (this.cachedProxyUrl !== undefined) {
            return this.cachedProxyUrl;
        }
        try {
            // 1. Check VS Code configuration
            const vsConfig = vscode.workspace.getConfiguration('http');
            const vsProxy = vsConfig.get('proxy');
            if (vsProxy && vsProxy.trim()) {
                logger_1.Logger.getInstance().info(`[Proxy] Using VS Code configured proxy: ${vsProxy.trim()}`);
                this.cachedProxyUrl = vsProxy.trim();
                return this.cachedProxyUrl;
            }
            // 2. Check environment variables
            const envProxy = process.env.HTTPS_PROXY || process.env.https_proxy ||
                process.env.HTTP_PROXY || process.env.http_proxy ||
                process.env.ALL_PROXY || process.env.all_proxy;
            if (envProxy && envProxy.trim()) {
                logger_1.Logger.getInstance().info(`[Proxy] Using environment proxy: ${envProxy.trim()}`);
                this.cachedProxyUrl = envProxy.trim();
                return this.cachedProxyUrl;
            }
            // 3. On Windows, check system proxy registry
            if (process.platform === 'win32') {
                try {
                    const regOut = (0, child_process_1.execSync)('powershell -NoProfile -Command "(Get-ItemProperty -Path \'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings\').ProxyServer"', { encoding: 'utf-8', timeout: 2000, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
                    if (regOut) {
                        // Might be "127.0.0.1:10808" or "http=127.0.0.1:10808;https=127.0.0.1:10808..."
                        let proxyAddr = regOut;
                        if (regOut.includes('https=')) {
                            const m = regOut.match(/https=([^;]+)/i);
                            if (m)
                                proxyAddr = m[1];
                        }
                        else if (regOut.includes('http=')) {
                            const m = regOut.match(/http=([^;]+)/i);
                            if (m)
                                proxyAddr = m[1];
                        }
                        if (proxyAddr) {
                            const finalProxy = proxyAddr.startsWith('http') ? proxyAddr : `http://${proxyAddr}`;
                            logger_1.Logger.getInstance().info(`[Proxy] Using Windows registry proxy: ${finalProxy}`);
                            this.cachedProxyUrl = finalProxy;
                            return this.cachedProxyUrl;
                        }
                    }
                }
                catch { /* best effort */ }
            }
            this.cachedProxyUrl = null;
            return null;
        }
        catch {
            this.cachedProxyUrl = null;
            return null;
        }
    }
    /**
     * Clears the cached proxy URL so it can be re-detected.
     */
    static clearProxyCache() {
        this.cachedProxyUrl = undefined;
    }
    /**
     * Executes an HTTP/HTTPS request, automatically routing through proxy if available.
     */
    static async request(targetUrl, options = {}) {
        const proxy = this.getProxyUrl();
        const timeoutMs = options.timeoutMs || 15000;
        // Try direct first if no proxy, or use proxy if detected
        if (proxy) {
            try {
                return await this.requestViaProxy(targetUrl, proxy, options, timeoutMs);
            }
            catch (proxyErr) {
                logger_1.Logger.getInstance().warn(`[Proxy] Request via proxy ${proxy} failed: ${proxyErr.message}. Retrying direct...`);
                // Fallback to direct request in case proxy is stale or broken
                return await this.requestDirect(targetUrl, options, timeoutMs);
            }
        }
        else {
            try {
                return await this.requestDirect(targetUrl, options, timeoutMs);
            }
            catch (directErr) {
                // If direct request failed (e.g. timeout in mainland China), try common local proxy ports as fallback
                for (const port of [10808, 7890, 10809, 1080, 2080]) {
                    const fallbackProxy = `http://127.0.0.1:${port}`;
                    try {
                        logger_1.Logger.getInstance().info(`[Proxy] Direct failed. Attempting fallback proxy ${fallbackProxy}...`);
                        const res = await this.requestViaProxy(targetUrl, fallbackProxy, options, 4000);
                        this.cachedProxyUrl = fallbackProxy;
                        logger_1.Logger.getInstance().info(`[Proxy] Fallback proxy ${fallbackProxy} connected successfully.`);
                        return res;
                    }
                    catch {
                        // continue checking next port
                    }
                }
                throw directErr;
            }
        }
    }
    /**
     * Makes a direct HTTPS / HTTP request without proxy.
     */
    static requestDirect(targetUrl, options, timeoutMs) {
        return new Promise((resolve, reject) => {
            const parsed = new url_1.URL(targetUrl);
            const isHttps = parsed.protocol === 'https:';
            const transport = isHttps ? https : http;
            const req = transport.request(targetUrl, {
                method: options.method || 'GET',
                headers: options.headers || {},
                timeout: timeoutMs,
            }, (res) => {
                const chunks = [];
                res.on('data', (c) => chunks.push(c));
                res.on('end', () => {
                    const bodyBuf = Buffer.concat(chunks);
                    const bodyStr = bodyBuf.toString('utf-8');
                    resolve({
                        status: res.statusCode || 200,
                        statusText: res.statusMessage || '',
                        headers: res.headers,
                        ok: (res.statusCode || 200) >= 200 && (res.statusCode || 200) < 300,
                        text: async () => bodyStr,
                        json: async () => JSON.parse(bodyStr),
                    });
                });
            });
            req.on('timeout', () => {
                req.destroy();
                reject(new Error(`Direct request timed out after ${timeoutMs}ms`));
            });
            req.on('error', reject);
            if (options.body) {
                req.write(options.body);
            }
            req.end();
        });
    }
    /**
     * Makes an HTTPS request tunneled through an HTTP CONNECT proxy.
     */
    static requestViaProxy(targetUrl, proxyUrl, options, timeoutMs) {
        return new Promise((resolve, reject) => {
            const target = new url_1.URL(targetUrl);
            const proxy = new url_1.URL(proxyUrl);
            let isDone = false;
            const timer = setTimeout(() => {
                if (!isDone) {
                    isDone = true;
                    reject(new Error(`Proxy request to ${targetUrl} timed out after ${timeoutMs}ms`));
                }
            }, timeoutMs);
            const connectReq = http.request({
                host: proxy.hostname,
                port: proxy.port || 80,
                method: 'CONNECT',
                path: `${target.hostname}:${target.port || (target.protocol === 'https:' ? 443 : 80)}`,
                headers: {
                    Host: `${target.hostname}:${target.port || (target.protocol === 'https:' ? 443 : 80)}`,
                },
            });
            connectReq.on('connect', (res, socket) => {
                if (res.statusCode !== 200) {
                    clearTimeout(timer);
                    isDone = true;
                    return reject(new Error(`Proxy CONNECT failed with status: ${res.statusCode} ${res.statusMessage}`));
                }
                const isHttps = target.protocol === 'https:';
                const clientReq = isHttps
                    ? https.request({
                        host: target.hostname,
                        port: target.port || 443,
                        path: target.pathname + target.search,
                        method: options.method || 'GET',
                        headers: {
                            Host: target.hostname,
                            ...(options.headers || {}),
                        },
                        createConnection: () => socket,
                        agent: false,
                    })
                    : http.request({
                        host: target.hostname,
                        port: target.port || 80,
                        path: target.pathname + target.search,
                        method: options.method || 'GET',
                        headers: {
                            Host: target.hostname,
                            ...(options.headers || {}),
                        },
                        createConnection: () => socket,
                        agent: false,
                    });
                clientReq.on('response', (tlsRes) => {
                    const chunks = [];
                    tlsRes.on('data', (c) => chunks.push(c));
                    tlsRes.on('end', () => {
                        clearTimeout(timer);
                        if (!isDone) {
                            isDone = true;
                            const bodyBuf = Buffer.concat(chunks);
                            const bodyStr = bodyBuf.toString('utf-8');
                            resolve({
                                status: tlsRes.statusCode || 200,
                                statusText: tlsRes.statusMessage || '',
                                headers: tlsRes.headers,
                                ok: (tlsRes.statusCode || 200) >= 200 && (tlsRes.statusCode || 200) < 300,
                                text: async () => bodyStr,
                                json: async () => JSON.parse(bodyStr),
                            });
                        }
                    });
                });
                clientReq.on('error', (err) => {
                    clearTimeout(timer);
                    if (!isDone) {
                        isDone = true;
                        reject(err);
                    }
                });
                if (options.body) {
                    clientReq.write(options.body);
                }
                clientReq.end();
            });
            connectReq.on('error', (err) => {
                clearTimeout(timer);
                if (!isDone) {
                    isDone = true;
                    reject(err);
                }
            });
            connectReq.end();
        });
    }
}
exports.HttpUtils = HttpUtils;
//# sourceMappingURL=http.utils.js.map