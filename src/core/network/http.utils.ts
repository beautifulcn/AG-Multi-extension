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

import * as http from 'http';
import * as https from 'https';
import { URL } from 'url';
import { execSync } from 'child_process';
import * as vscode from 'vscode';
import { Logger } from '../utils/logger';

export interface HttpResponse {
  status: number;
  statusText: string;
  headers: Record<string, string | string[] | undefined>;
  text(): Promise<string>;
  json<T = unknown>(): Promise<T>;
  ok: boolean;
}

export interface HttpRequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: string;
  timeoutMs?: number;
}

export class HttpUtils {
  private static cachedProxyUrl: string | null | undefined = undefined;

  /**
   * Detects the best proxy URL to use.
   */
  static getProxyUrl(): string | null {
    if (this.cachedProxyUrl !== undefined) {
      return this.cachedProxyUrl;
    }

    try {
      // 1. Check VS Code configuration
      const vsConfig = vscode.workspace.getConfiguration('http');
      const vsProxy = vsConfig.get<string>('proxy');
      if (vsProxy && vsProxy.trim()) {
        Logger.getInstance().info(`[Proxy] Using VS Code configured proxy: ${vsProxy.trim()}`);
        this.cachedProxyUrl = vsProxy.trim();
        return this.cachedProxyUrl;
      }

      // 2. Check environment variables
      const envProxy = process.env.HTTPS_PROXY || process.env.https_proxy ||
                        process.env.HTTP_PROXY || process.env.http_proxy ||
                        process.env.ALL_PROXY || process.env.all_proxy;
      if (envProxy && envProxy.trim()) {
        Logger.getInstance().info(`[Proxy] Using environment proxy: ${envProxy.trim()}`);
        this.cachedProxyUrl = envProxy.trim();
        return this.cachedProxyUrl;
      }

      // 3. On Windows, check system proxy registry
      if (process.platform === 'win32') {
        try {
          const regOut = execSync(
            'powershell -NoProfile -Command "(Get-ItemProperty -Path \'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings\').ProxyServer"',
            { encoding: 'utf-8', timeout: 2000, stdio: ['ignore', 'pipe', 'ignore'] }
          ).trim();

          if (regOut) {
            // Might be "127.0.0.1:10808" or "http=127.0.0.1:10808;https=127.0.0.1:10808..."
            let proxyAddr = regOut;
            if (regOut.includes('https=')) {
              const m = regOut.match(/https=([^;]+)/i);
              if (m) {proxyAddr = m[1];}
            } else if (regOut.includes('http=')) {
              const m = regOut.match(/http=([^;]+)/i);
              if (m) {proxyAddr = m[1];}
            }
            if (proxyAddr) {
              const finalProxy = proxyAddr.startsWith('http') ? proxyAddr : `http://${proxyAddr}`;
              Logger.getInstance().info(`[Proxy] Using Windows registry proxy: ${finalProxy}`);
              this.cachedProxyUrl = finalProxy;
              return this.cachedProxyUrl;
            }
          }
        } catch { /* best effort */ }
      }

      this.cachedProxyUrl = null;
      return null;
    } catch {
      this.cachedProxyUrl = null;
      return null;
    }
  }

  /**
   * Clears the cached proxy URL so it can be re-detected.
   */
  static clearProxyCache(): void {
    this.cachedProxyUrl = undefined;
  }

  /**
   * Executes an HTTP/HTTPS request, automatically routing through proxy if available.
   */
  static async request(targetUrl: string, options: HttpRequestOptions = {}): Promise<HttpResponse> {
    const proxy = this.getProxyUrl();
    const timeoutMs = options.timeoutMs || 15000;

    // Try direct first if no proxy, or use proxy if detected
    if (proxy) {
      try {
        return await this.requestViaProxy(targetUrl, proxy, options, timeoutMs);
      } catch (proxyErr) {
        const message = proxyErr instanceof Error ? proxyErr.message : String(proxyErr);
        Logger.getInstance().warn(`[Proxy] Request via proxy ${proxy} failed: ${message}. Retrying direct...`);
        // Fallback to direct request in case proxy is stale or broken
        return await this.requestDirect(targetUrl, options, timeoutMs);
      }
    } else {
      try {
        return await this.requestDirect(targetUrl, options, timeoutMs);
      } catch (directErr) {
        // If direct request failed (e.g. timeout in mainland China), try common local proxy ports as fallback
        for (const port of [10808, 7890, 10809, 1080, 2080]) {
          const fallbackProxy = `http://127.0.0.1:${port}`;
          try {
            Logger.getInstance().info(`[Proxy] Direct failed. Attempting fallback proxy ${fallbackProxy}...`);
            const res = await this.requestViaProxy(targetUrl, fallbackProxy, options, 4000);
            this.cachedProxyUrl = fallbackProxy;
            Logger.getInstance().info(`[Proxy] Fallback proxy ${fallbackProxy} connected successfully.`);
            return res;
          } catch {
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
  private static requestDirect(targetUrl: string, options: HttpRequestOptions, timeoutMs: number): Promise<HttpResponse> {
    return new Promise((resolve, reject) => {
      const parsed = new URL(targetUrl);
      const isHttps = parsed.protocol === 'https:';
      const transport = isHttps ? https : http;

      const req = transport.request(targetUrl, {
        method: options.method || 'GET',
        headers: options.headers || {},
        timeout: timeoutMs,
      }, (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (c: Buffer) => chunks.push(c));
        res.on('end', () => {
          const bodyBuf = Buffer.concat(chunks);
          const bodyStr = bodyBuf.toString('utf-8');
          resolve({
            status: res.statusCode || 200,
            statusText: res.statusMessage || '',
            headers: res.headers as Record<string, string | string[] | undefined>,
            ok: (res.statusCode || 200) >= 200 && (res.statusCode || 200) < 300,
            text: async () => bodyStr,
            json: async <T>() => JSON.parse(bodyStr) as T,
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
  private static requestViaProxy(
    targetUrl: string,
    proxyUrl: string,
    options: HttpRequestOptions,
    timeoutMs: number
  ): Promise<HttpResponse> {
    return new Promise((resolve, reject) => {
      const target = new URL(targetUrl);
      const proxy = new URL(proxyUrl);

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
          const chunks: Buffer[] = [];
          tlsRes.on('data', (c: Buffer) => chunks.push(c));
          tlsRes.on('end', () => {
            clearTimeout(timer);
            if (!isDone) {
              isDone = true;
              const bodyBuf = Buffer.concat(chunks);
              const bodyStr = bodyBuf.toString('utf-8');
              resolve({
                status: tlsRes.statusCode || 200,
                statusText: tlsRes.statusMessage || '',
                headers: tlsRes.headers as Record<string, string | string[] | undefined>,
                ok: (tlsRes.statusCode || 200) >= 200 && (tlsRes.statusCode || 200) < 300,
                text: async () => bodyStr,
                json: async <T>() => JSON.parse(bodyStr) as T,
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
