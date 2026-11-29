/**
 * Account Service (Use Cases / Logic)
 *
 * Orchestrates the interactions between Auth, API, and DB services.
 * Implements the core workflows of the extension.
 */
import * as vscode from 'vscode';
import { AuthService } from '../../infrastructure/auth/auth.service';
import { BalanceService } from '../../infrastructure/api/balance.service';
import { IAccountRepository } from '../../core/domain/repositories/account.repository';
import { StateDbService, SwitchStartResult } from '../../infrastructure/storage/state-db.service';
import { AccountStatus, AccountAuthorizationStatus } from '../../core/domain/models/account.model';
import { EligibilityService } from '../../infrastructure/api/eligibility.service';
export declare class AccountService {
    private authService;
    private balanceService;
    private accountRepo;
    private stateDbService;
    private eligibilityService;
    private _onAccountsChanged;
    readonly onAccountsChanged: vscode.Event<void>;
    /** Manually fire the accounts changed event (e.g. after import) */
    emitAccountsChanged(): void;
    /** Timestamp of the last successful refresh start (ms) */
    private _lastRefreshTime;
    /** Minimum interval between refreshes in milliseconds (30 seconds) */
    private static readonly REFRESH_COOLDOWN_MS;
    /** Whether a refresh is currently in progress */
    private _isRefreshing;
    private _isSwitching;
    private _isAuthorizing;
    private _checkingAuthorizations?;
    private readonly verificationUrls;
    constructor(authService: AuthService, balanceService: BalanceService, accountRepo: IAccountRepository, stateDbService: StateDbService, eligibilityService?: EligibilityService);
    /**
     * Workflow: Add a new Google account
     * Authenticates, fetches initial balance (fails gracefully), and saves locally.
     */
    addAccountWorkflow(): Promise<void>;
    /**
     * Workflow: Switch active account
     * Verifies identity and permissions, upgrades older grants, then schedules a restart.
     */
    switchAccountWorkflow(email: string, requireConfirmation?: boolean): Promise<SwitchStartResult>;
    private prepareAccountSwitch;
    getAccountAuthorizationStatus(email: string): Promise<AccountAuthorizationStatus>;
    private checkEligibility;
    verifyAccountEligibilityWorkflow(email: string, openBrowser?: boolean): Promise<void>;
    /** Check legacy saved grants silently; checking never starts browser authentication. */
    checkSavedAuthorizations(force?: boolean): Promise<void>;
    private checkUnknownAuthorizations;
    verifyAccountSwitchOnStartup(): Promise<void>;
    /**
     * Get the currently active account email directly from Antigravity's state database.
     * Does NOT rely on the tool's local database.
     */
    getActiveAntigravityEmail(): Promise<string | null | undefined>;
    /**
     * Workflow: Refresh all balances
     * Loops through all stored accounts and updates their credits/status.
     *
     *   - When auto-refresh is disabled — only the active account gets updated.
     *   - When the user is searching — only the visible accounts are refreshed.
     * @param notify Whether to show toast notification on completion
     * @param options.onAccountStart Called when an individual account starts refreshing
     * @param options.onAccountDone  Called when an individual account finishes (success or skip)
     * @param options.onComplete     Called when all accounts are done
     * @param options.signal         AbortSignal to cancel the refresh mid-loop
     * @param options.orderedEmails  If provided, accounts are refreshed in this order (matching UI display order)
     * @param options.onlyEmails     If provided, only accounts matching these emails are refreshed
     */
    refreshBalancesWorkflow(notify?: boolean, options?: {
        onAccountStart?: (email: string) => void;
        onAccountDone?: (email: string, updatedBalances?: Record<string, any>, updatedStatus?: AccountStatus) => void;
        onComplete?: () => void;
        signal?: AbortSignal;
        orderedEmails?: string[];
        onlyEmails?: string[];
    }): Promise<void>;
    /**
     * Refreshes the balance for a single account.
     * Used when auto-refresh is disabled — only the active account gets updated.
     * Follows the same per-account logic as refreshBalancesWorkflow.
     */
    refreshSingleAccountBalance(email: string, callbacks?: {
        onStart?: (email: string) => void;
        onDone?: (email: string, balances?: Record<string, any>, status?: AccountStatus) => void;
    }): Promise<void>;
    /**
     * Workflow: Re-authenticate an account with an expired token
     * Runs the OAuth flow again for the SAME email, verifies identity,
     * and updates stored tokens without losing any account data (alias, device profile, etc.).
     */
    reAuthenticateWorkflow(email: string): Promise<void>;
    /**
     * Workflow: Remove account
     * Prompts for confirmation and wipes data.
     */
    removeAccountWorkflow(email: string): Promise<void>;
}
//# sourceMappingURL=account.service.d.ts.map