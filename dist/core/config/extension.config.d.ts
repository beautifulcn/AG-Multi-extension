/**
 * Extension Configuration — Centralized configuration access
 *
 * Wraps VS Code's configuration API with typed accessors
 * for all Antigravity Account Manager settings.
 */
import * as vscode from 'vscode';
export declare class ExtensionConfig {
    private static instance;
    private context;
    private constructor();
    static getInstance(): ExtensionConfig;
    /**
     * Must be called once during activation with the extension context.
     */
    initialize(context: vscode.ExtensionContext): void;
    /**
     * Get the current display language code (e.g., 'en', 'ar')
     */
    getLanguage(): string;
    /**
     * Whether automatic balance refresh on panel open is enabled
     */
    isAutoRefreshEnabled(): boolean;
    /**
     * Get the refresh interval in minutes
     */
    getRefreshIntervalMinutes(): number;
    /**
     * Get the low credit warning threshold
     */
    getLowCreditThreshold(): number;
    /**
     * Get the extension context (for services that need it)
     */
    getContext(): vscode.ExtensionContext;
    private getConfig;
}
//# sourceMappingURL=extension.config.d.ts.map