/**
 * Antigravity Hub — VS Code Extension Entry Point
 *
 * This is the main activation/deactivation entry for the extension.
 * It follows the Composition Root pattern: all dependencies are wired here
 * and injected into the appropriate layers.
 */
import * as vscode from 'vscode';
/**
 * Called when the extension is activated.
 * Responsible for:
 * - Initializing core services (Logger, I18n, Config)
 * - Registering commands
 * - Setting up the sidebar webview
 * - Initializing the status bar
 */
export declare function activate(context: vscode.ExtensionContext): void;
/**
 * Called when the extension is deactivated.
 * Clean up resources here.
 */
export declare function deactivate(): void;
//# sourceMappingURL=extension.d.ts.map