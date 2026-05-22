/**
 * Theme Helper
 *
 * Provides utilities for injecting the global theme and RTL direction
 * into Webview HTML content.
 */
import * as vscode from 'vscode';
export declare class ThemeHelper {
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
    static getWebviewHtml(webview: vscode.Webview, extensionUri: vscode.Uri, content: string, title: string): string;
}
//# sourceMappingURL=theme.helper.d.ts.map