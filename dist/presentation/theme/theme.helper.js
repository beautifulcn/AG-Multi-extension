"use strict";
/**
 * Theme Helper
 *
 * Provides utilities for injecting the global theme and RTL direction
 * into Webview HTML content.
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
exports.ThemeHelper = void 0;
const vscode = __importStar(require("vscode"));
const i18n_service_1 = require("../../i18n/i18n.service");
class ThemeHelper {
    /**
     * Generates the base HTML wrapper for Webviews, automatically injecting
     * the global CSS, CSP (Content Security Policy), and localization direction (LTR/RTL).
     *
     * @param webview - The VS Code Webview instance
     * @param extensionUri - URI of the extension to resolve local assets
     * @param content - The specific HTML content to wrap
     * @param title - The page title
     * @returns Complete HTML string
     */
    static getWebviewHtml(webview, extensionUri, content, title) {
        const i18n = i18n_service_1.I18nService.getInstance();
        const isRtl = i18n.isRtl();
        const dir = isRtl ? 'rtl' : 'ltr';
        // Resolve path to our global theme CSS
        const themeUri = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, 'src', 'presentation', 'theme', 'global.css'));
        // Content Security Policy to ensure security inside Webview
        const cspSource = webview.cspSource;
        const csp = `default-src 'none'; style-src ${cspSource} 'unsafe-inline'; script-src 'nonce-webview'; img-src ${cspSource} https:;`;
        return `<!DOCTYPE html>
<html lang="${i18n.getLocale()}" dir="${dir}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Security-Policy" content="${csp}">
    <title>${title}</title>
    
    <!-- Inject Global Theme -->
    <link href="${themeUri}" rel="stylesheet" />
    
    <!-- Optional: Inject VS Code default styles as fallback or base -->
    <style>
        /* Add any dynamic CSS overrides here if needed */
    </style>
</head>
<body dir="${dir}">
    ${content}
</body>
</html>`;
    }
}
exports.ThemeHelper = ThemeHelper;
//# sourceMappingURL=theme.helper.js.map