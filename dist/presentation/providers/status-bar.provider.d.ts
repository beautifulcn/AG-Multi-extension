/**
 * Status Bar Provider
 *
 * Manages the VS Code status bar item for the extension.
 * Displays the currently active account and its credit balance.
 * Provides a quick click action to switch accounts.
 */
import * as vscode from 'vscode';
import { IAccountRepository } from '../../core/domain/repositories/account.repository';
import { AccountService } from '../../features/accounts/account.service';
export declare class StatusBarProvider implements vscode.Disposable {
    private accountRepo;
    private accountService;
    private statusBarItem;
    constructor(accountRepo: IAccountRepository, accountService: AccountService);
    /**
     * Refreshes the status bar display based on the current active account.
     */
    update(): Promise<void>;
    /**
     * Applies the same filtering/merging pipeline used in the main webview UI.
     * This ensures the status bar tooltip shows only the same models visible in the extension panel.
     *
     * Pipeline phases:
     *   1. Separate credits (plain numbers) from models (objects with 'value')
     *   2. Exclude by prefix: chat*, tap*, tab*
     *   3. Exclude gemini-2.5
     *   4. Strip -low/-high suffixes and deduplicate
     *   5. Unconditional exclusion of "lite" models
     *   6. Keep original provider model names (no forced Claude merge)
     */
    private filterBalances;
    /**
     * Cleans up the UI element when the extension is deactivated.
     */
    dispose(): void;
}
//# sourceMappingURL=status-bar.provider.d.ts.map