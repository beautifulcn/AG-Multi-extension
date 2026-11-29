"use strict";
/**
 * API Client Base
 *
 * Centralizes HTTP requests with the proper Antigravity User-Agent and headers.
 * Uses native fetch API (available in modern VS Code / Node.js).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiClient = void 0;
const app_constants_1 = require("../constants/app.constants");
const logger_1 = require("../utils/logger");
const http_utils_1 = require("./http.utils");
class ApiClient {
    /**
     * Constructs the required Antigravity User-Agent based on OS.
     */
    static getUserAgent() {
        const version = app_constants_1.API.DEFAULT_VERSION;
        const platform = process.platform === 'win32' ? 'windows' :
            process.platform === 'darwin' ? 'darwin' : 'linux';
        const arch = process.arch === 'arm64' ? 'arm64' : 'amd64';
        return `antigravity/${version} ${platform}/${arch}`;
    }
    /**
     * Performs an HTTP request with standard Antigravity headers.
     */
    static async request(url, options = {}) {
        const headers = {
            'User-Agent': this.getUserAgent(),
            'Content-Type': 'application/json',
            ...options.headers,
        };
        if (options.accessToken) {
            headers['Authorization'] = `Bearer ${options.accessToken}`;
        }
        try {
            const response = await http_utils_1.HttpUtils.request(url, {
                method: options.method || 'GET',
                headers,
                body: options.body ? JSON.stringify(options.body) : undefined,
                timeoutMs: 15000,
            });
            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }
            const text = await response.text();
            // Handle empty responses
            if (!text)
                return {};
            return JSON.parse(text);
        }
        catch (error) {
            logger_1.Logger.getInstance().error(`API Request failed for ${url}`, error.message);
            throw error;
        }
    }
}
exports.ApiClient = ApiClient;
//# sourceMappingURL=api.client.js.map