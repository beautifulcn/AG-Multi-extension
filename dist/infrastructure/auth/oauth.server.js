"use strict";
/**
 * OAuth Local Server
 *
 * Spins up a temporary local HTTP server to receive the OAuth2 callback
 * from Google. It tries a list of ports sequentially until it finds an open one.
 * Once the code is received, it serves a stylized success HTML page and closes.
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
exports.OAuthServer = void 0;
const http = __importStar(require("http"));
const url = __importStar(require("url"));
const logger_1 = require("../../core/utils/logger");
const app_constants_1 = require("../../core/constants/app.constants");
const i18n_service_1 = require("../../i18n/i18n.service");
class OAuthServer {
    server = null;
    currentPort = null;
    /**
     * Starts the server on the first available port from the configured list.
     * @returns The port number the server is listening on.
     */
    async start() {
        this.server = http.createServer();
        this.currentPort = await this.listenOnAvailablePort(app_constants_1.OAUTH.PORTS, 0);
        logger_1.Logger.getInstance().info(`OAuth Server started successfully on port ${this.currentPort}`);
        return this.currentPort;
    }
    /**
     * Listens for the OAuth callback request and extracts the authorization code.
     * Resolves when the code is received, or rejects if it times out.
     * Automatically closes the server upon completion.
     */
    async waitForAuthCode(timeoutMs = 5 * 60 * 1000) {
        const i18n = i18n_service_1.I18nService.getInstance();
        if (!this.server) {
            throw new Error('OAuth Server has not been started.');
        }
        return new Promise((resolve, reject) => {
            let timeoutHandle;
            const cleanup = () => {
                if (timeoutHandle)
                    clearTimeout(timeoutHandle);
                if (this.server) {
                    this.server.close();
                    this.server = null;
                }
            };
            // Set timeout to prevent the server from running indefinitely
            timeoutHandle = setTimeout(() => {
                cleanup();
                reject(new Error(i18n.t('oauth.timeout')));
            }, timeoutMs);
            this.server.on('request', (req, res) => {
                const reqUrl = url.parse(req.url || '', true);
                // Only handle the specific redirect path
                if (reqUrl.pathname === app_constants_1.OAUTH.REDIRECT_PATH) {
                    const code = reqUrl.query.code;
                    const error = reqUrl.query.error;
                    if (error) {
                        res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
                        res.end(this.getHtmlResponse(i18n.t('oauth.authFailedTitle'), i18n.t('oauth.authFailedDetail', { error }), false));
                        cleanup();
                        reject(new Error(`OAuth Error: ${error}`));
                        return;
                    }
                    if (code) {
                        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                        res.end(this.getHtmlResponse(i18n.t('oauth.authSuccessTitle'), i18n.t('oauth.authSuccessDetail'), true));
                        cleanup();
                        resolve(code);
                        return;
                    }
                }
                else {
                    // Return 404 for any other rogue requests (like favicon.ico)
                    res.writeHead(404);
                    res.end();
                }
            });
        });
    }
    /**
     * Recursively tries ports until it successfully binds.
     */
    listenOnAvailablePort(ports, index) {
        return new Promise((resolve, reject) => {
            if (index >= ports.length) {
                const i18n = i18n_service_1.I18nService.getInstance();
                return reject(new Error(i18n.t('oauth.noPorts')));
            }
            const port = ports[index];
            this.server.once('error', (err) => {
                if (err.code === 'EADDRINUSE') {
                    logger_1.Logger.getInstance().warn(`Port ${port} is in use, trying next port...`);
                    resolve(this.listenOnAvailablePort(ports, index + 1));
                }
                else {
                    reject(err);
                }
            });
            this.server.listen(port, '127.0.0.1', () => {
                // Successfully bound
                this.server.removeAllListeners('error');
                resolve(port);
            });
        });
    }
    /**
     * Generates a beautifully styled HTML response page that aligns with the extension's theme.
     */
    getHtmlResponse(title, message, isSuccess) {
        const color = isSuccess ? '#22c55e' : '#ef4444'; // Green for success, Red for error
        const icon = isSuccess ? '✅' : '❌';
        const appName = 'AG Multi';
        return `
      <!DOCTYPE html>
      <html lang="${i18n_service_1.I18nService.getInstance().getLocale()}" dir="${i18n_service_1.I18nService.getInstance().isRtl() ? 'rtl' : 'ltr'}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${appName} - Authentication</title>
        <style>
          body {
            background-color: #110c18;
            color: #faf5ff;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            padding: 20px;
            box-sizing: border-box;
          }
          .container {
            background-color: #1e152a;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.5), 0 0 15px rgba(107, 33, 168, 0.3);
            text-align: center;
            border-top: 4px solid ${color};
            max-width: 450px;
            width: 100%;
          }
          h1 { 
            color: ${color}; 
            margin-bottom: 15px; 
            font-size: 1.8rem;
          }
          p { 
            color: #d8b4fe; 
            font-size: 1.1rem; 
            line-height: 1.6; 
            margin-bottom: 30px;
          }
          .icon { 
            font-size: 4.5rem; 
            margin-bottom: 20px; 
            display: inline-block;
            animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          }
          .btn {
            background-color: #6b21a8;
            color: white;
            border: none;
            padding: 12px 28px;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            text-decoration: none;
            display: inline-block;
            box-shadow: 0 4px 12px rgba(107, 33, 168, 0.4);
          }
          .btn:hover {
            background-color: #9333ea;
            transform: translateY(-1px);
            box-shadow: 0 6px 16px rgba(107, 33, 168, 0.5);
          }
          .btn:active {
            transform: translateY(0);
          }
          .secondary-msg {
            margin-top: 20px;
            font-size: 0.9rem;
            color: #94a3b8;
            display: none;
          }
          @keyframes popIn {
            0% { transform: scale(0); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="icon">${icon}</div>
          <h1>${title}</h1>
          <p id="main-message">${message}</p>
          <button id="close-btn" class="btn" onclick="handleClose()">${i18n_service_1.I18nService.getInstance().t('oauth.closeWindow')}</button>
          <div id="fallback-msg" class="secondary-msg">
            ${i18n_service_1.I18nService.getInstance().getLocale().startsWith('zh')
            ? '如果窗口没有自动关闭，请手动关闭此标签页。'
            : 'If the window didn\'t close, you can safely close this tab manually.'}
          </div>
        </div>
        <script>
          function handleClose() {
            window.close();
            // If window.close() failed to execute immediately (blocked by browser),
            // show the fallback message.
            document.getElementById('fallback-msg').style.display = 'block';
            document.getElementById('close-btn').innerText = '${i18n_service_1.I18nService.getInstance().getLocale().startsWith('zh') ? '请手动关闭' : 'Close Manually'}';
          }

          // Attempt to auto-close the window after 3 seconds on success
          if (${isSuccess}) {
            setTimeout(() => {
              try {
                window.close();
                // Check if it's still open (sometimes hard to detect but we can show the msg)
                setTimeout(() => {
                   document.getElementById('fallback-msg').style.display = 'block';
                }, 100);
              } catch(e) {}
            }, 3000);
          }
        </script>
      </body>
      </html>
    `;
    }
}
exports.OAuthServer = OAuthServer;
//# sourceMappingURL=oauth.server.js.map