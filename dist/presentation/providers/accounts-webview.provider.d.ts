/**
 * Accounts Webview Provider
 *
 * Manages the UI in the VS Code Sidebar.
 * Displays accounts, balances, and provides quick actions (Add, Switch, Delete).
 * Injects a beautiful Dark Purple CSS theme directly.
 */
import * as vscode from 'vscode';
import { IAccountRepository } from '../../core/domain/repositories/account.repository';
import { AccountService } from '../../features/accounts/account.service';
export declare class AccountsWebviewProvider implements vscode.WebviewViewProvider {
    private readonly extensionUri;
    private readonly accountRepo;
    private readonly accountService;
    static readonly viewType = "antigravity-hub.accountsView";
    private _view?;
    /**
     * Cached email of the account pinned by detectAndPinActiveAccount().
     * null = no account is pinned (either list is empty, logged out, or email not in list).
     * Once set, the post-refresh re-sort will respect this pin and not re-order this account.
     */
    private _pinnedActiveEmail;
    /** Current search query preserved across webview re-renders */
    private _searchQuery;
    constructor(extensionUri: vscode.Uri, accountRepo: IAccountRepository, accountService: AccountService);
    /** AbortController for the current refresh cycle (null = not refreshing) */
    private _refreshAbortController;
    resolveWebviewView(webviewView: vscode.WebviewView, context: vscode.WebviewViewResolveContext, _token: vscode.CancellationToken): void;
    /**
     * Checks if the current editor is Antigravity (or a variant thereof).
     */
    private isAntigravityEditor;
    /**
     * Forces a re-render of the Webview HTML.
     */
    refresh(): Promise<void>;
    /**
     * Independent process: Detects the currently active Antigravity account
     * and pins it to the top of the account list.
     *
     * This is NOT part of the balance refresh flow. It runs:
     *   - When the UI opens (before balance refresh consideration)
     *   - Before any manual balance refresh
     *   - When the user clicks the manual refresh button
     *
     * Flow:
     *   1. Check if the tool's account list is empty → stop
     *   2. Read the logged-in email from Antigravity's state.vscdb
     *   3. If no email (logged out) → clear pin, stop
     *   4. If email exists, check if it's in the tool's account list
     *   5. If found → pin it (store in _pinnedActiveEmail)
     *   6. If not found → clear pin
     */
    private detectAndPinActiveAccount;
    /**
     * Refreshes all account balances progressively.
     * Sends per-account start/done messages to the webview so the UI can
     * show a small loading indicator on each card individually instead of
     * a full-screen overlay.
     */
    private handleProgressiveRefresh;
    /**
     * Refreshes only the active (pinned) account's balance.
     * Used when auto-refresh is disabled — provides a lightweight update
     * for just the account currently in use by Antigravity.
     * Only runs if more than 5 minutes have passed since that account's last refresh.
     */
    private handleActiveAccountRefresh;
    /**
     * Computes the display order of accounts (same sort used in _getHtmlForWebview).
     * Returns an array of emails in the order they appear in the UI.
     */
    private getDisplayOrderEmails;
    private handleExport;
    private handleImport;
    /**
     * Generates the dynamic HTML content with embedded CSS variables.
     */
    private _getHtmlForWebview;
    /**
     * Applies the exact same filtering/merging pipeline as the UI to extract the final model keys.
     */
    private extractFilteredModelKeys;
    /**
     * Finds the newest Claude model key from a list of keys.
     */
    private findNewestClaudeKey;
    /**
     * Extracts the balance value of a specific model from the raw balances object.
     * Handles "claude-{version}-All" mapping by finding a matching base version.
     */
    private getModelBalanceValue;
}
//# sourceMappingURL=accounts-webview.provider.d.ts.map