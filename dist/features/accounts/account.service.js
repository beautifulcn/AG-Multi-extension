"use strict";
/**
 * Account Service (Use Cases / Logic)
 *
 * Orchestrates the interactions between Auth, API, and DB services.
 * Implements the core workflows of the extension.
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
exports.AccountService = void 0;
const vscode = __importStar(require("vscode"));
const auth_service_1 = require("../../infrastructure/auth/auth.service");
const logger_1 = require("../../core/utils/logger");
const i18n_service_1 = require("../../i18n/i18n.service");
const account_model_1 = require("../../core/domain/models/account.model");
const extension_config_1 = require("../../core/config/extension.config");
const device_profile_model_1 = require("../../core/domain/models/device-profile.model");
const app_constants_1 = require("../../core/constants/app.constants");
const eligibility_service_1 = require("../../infrastructure/api/eligibility.service");
class AccountService {
    authService;
    balanceService;
    accountRepo;
    stateDbService;
    eligibilityService;
    _onAccountsChanged = new vscode.EventEmitter();
    onAccountsChanged = this._onAccountsChanged.event;
    /** Manually fire the accounts changed event (e.g. after import) */
    emitAccountsChanged() {
        this._onAccountsChanged.fire();
    }
    /** Timestamp of the last successful refresh start (ms) */
    _lastRefreshTime = 0;
    /** Minimum interval between refreshes in milliseconds (30 seconds) */
    static REFRESH_COOLDOWN_MS = 30_000;
    /** Whether a refresh is currently in progress */
    _isRefreshing = false;
    _isSwitching = false;
    _isAuthorizing = false;
    _checkingAuthorizations;
    verificationUrls = new Map();
    constructor(authService, balanceService, accountRepo, stateDbService, eligibilityService = new eligibility_service_1.EligibilityService()) {
        this.authService = authService;
        this.balanceService = balanceService;
        this.accountRepo = accountRepo;
        this.stateDbService = stateDbService;
        this.eligibilityService = eligibilityService;
    }
    /**
     * Workflow: Add a new Google account
     * Authenticates, fetches initial balance (fails gracefully), and saves locally.
     */
    async addAccountWorkflow() {
        const i18n = i18n_service_1.I18nService.getInstance();
        try {
            await vscode.window.withProgress({
                location: vscode.ProgressLocation.Notification,
                title: i18n.t('auth.signingIn'),
                cancellable: false
            }, async (progress) => {
                // 1. Authenticate via Browser
                const { tokens, profile } = await this.authService.login();
                progress.report({ message: i18n.t('common.loading') });
                // 2. Fetch Initial Balance (Decision 1: Fails gracefully)
                const balanceInfo = await this.balanceService.getBalanceInfo(tokens.accessToken);
                // 3. Save core account data and secure tokens
                const expiresAt = Math.floor(Date.now() / 1000) + tokens.expiresIn;
                await this.accountRepo.saveAccount({
                    email: profile.email,
                    name: profile.name,
                    avatarUrl: profile.picture,
                    projectId: balanceInfo.projectId,
                    accessToken: tokens.accessToken,
                    refreshToken: tokens.refreshToken,
                    expiresAt: expiresAt,
                    scopes: tokens.scopes
                });
                // Determine status based on config thresholds
                const config = extension_config_1.ExtensionConfig.getInstance();
                let finalStatus = balanceInfo.hasError ? account_model_1.AccountStatus.ERROR : account_model_1.AccountStatus.ACTIVE;
                let totalCredits = 0;
                if (!balanceInfo.hasError) {
                    const values = Object.values(balanceInfo.balances);
                    totalCredits = values.reduce((sum, val) => sum + (typeof val === 'number' ? val : (val?.value || 0)), 0);
                    if (values.length > 0 && totalCredits <= 0)
                        finalStatus = account_model_1.AccountStatus.DEPLETED;
                    else if (totalCredits <= config.getLowCreditThreshold())
                        finalStatus = account_model_1.AccountStatus.LOW_BALANCE;
                }
                // 4. Update dynamic properties (balances, plan)
                await this.accountRepo.updateAccount(profile.email, {
                    balances: balanceInfo.balances,
                    plan: balanceInfo.plan,
                    status: finalStatus,
                    ...(!balanceInfo.hasError ? { lastRefreshedAt: new Date().toISOString() } : {})
                });
                // 5. Generate unique Device Profile for this account
                progress.report({ message: i18n.t('service.generatingDeviceProfile') });
                const existingProfile = await this.accountRepo.getDeviceProfile(profile.email);
                if (!existingProfile) {
                    const deviceProfile = (0, device_profile_model_1.generateDeviceProfile)();
                    await this.accountRepo.storeDeviceProfile(profile.email, deviceProfile);
                    logger_1.Logger.getInstance().info(`Generated new device profile for ${profile.email}`);
                }
                // 6. Notify User
                if (balanceInfo.hasError) {
                    vscode.window.showWarningMessage(i18n.t('service.accountAddedErrorBalance', { email: profile.email }));
                }
                else {
                    const formattedBalances = Object.entries(balanceInfo.balances).map(([k, v]) => `${k}: ${v}`).join(' | ');
                    vscode.window.showInformationMessage(i18n.t('service.accountAddedSuccess', { email: profile.email, balances: formattedBalances }));
                }
                this._onAccountsChanged.fire();
            });
        }
        catch (error) {
            logger_1.Logger.getInstance().error('Add account workflow failed', error);
            vscode.window.showErrorMessage(i18n.t('service.accountAddError', { error: error.message }));
        }
    }
    /**
     * Workflow: Switch active account
     * Verifies identity and permissions, upgrades older grants, then schedules a restart.
     */
    async switchAccountWorkflow(email, requireConfirmation = true) {
        const i18n = i18n_service_1.I18nService.getInstance();
        if (this._isSwitching || this._isAuthorizing) {
            vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress'));
            return 'cancelled';
        }
        this._isSwitching = true;
        try {
            return await vscode.window.withProgress({ location: vscode.ProgressLocation.Notification,
                title: i18n.t('service.checkingSavedLogin', { email }), cancellable: false }, () => this.prepareAccountSwitch(email, requireConfirmation));
        }
        catch (error) {
            logger_1.Logger.getInstance().error(`Account switch preparation failed for ${email}`, error);
            vscode.window.showErrorMessage(i18n.t('service.switchFailed', { email }));
            return 'error';
        }
        finally {
            this._isSwitching = false;
            this._onAccountsChanged.fire();
        }
    }
    async prepareAccountSwitch(email, requireConfirmation) {
        const account = await this.accountRepo.getAccount(email);
        if (!account)
            return 'error';
        let tokens = await this.accountRepo.getTokens(email);
        if (!tokens) {
            const i18n = i18n_service_1.I18nService.getInstance();
            vscode.window.showErrorMessage(i18n.t('service.missingLoginData', { email }));
            return 'error';
        }
        // Refresh on every switch and verify Google's returned identity. Cached
        // account labels alone cannot prove that the saved refresh token is theirs.
        {
            logger_1.Logger.getInstance().info(`Refreshing and validating the target account before switching: ${email}`);
            try {
                const newTokens = await this.authService.refreshAccessToken(tokens.refreshToken);
                tokens = {
                    accessToken: newTokens.accessToken,
                    refreshToken: newTokens.refreshToken, // Keeps original if response omits it
                    expiresAt: Math.floor(Date.now() / 1000) + newTokens.expiresIn,
                    scopes: newTokens.scopes
                };
                const profile = await this.authService.fetchUserProfile(tokens.accessToken);
                if (profile.email.toLowerCase() !== account.email.toLowerCase()) {
                    const i18n = i18n_service_1.I18nService.getInstance();
                    vscode.window.showErrorMessage(i18n.t('service.reAuthEmailMismatch', { actual: profile.email, expected: account.email }));
                    return 'error';
                }
                await this.accountRepo.storeTokens(email, tokens);
                await this.accountRepo.updateAccount(email, { name: profile.name, ...(profile.picture ? { avatarUrl: profile.picture } : {}),
                    ...(account.status === account_model_1.AccountStatus.TOKEN_EXPIRED ? { status: account_model_1.AccountStatus.ACTIVE } : {}) });
                account.name = profile.name;
                if (profile.picture) {
                    account.avatarUrl = profile.picture;
                }
                if (this.stateDbService.requiresAICodeScope(email) && !tokens.scopes?.includes(app_constants_1.OAUTH.AICODE_SCOPE)) {
                    const i18n = i18n_service_1.I18nService.getInstance();
                    logger_1.Logger.getInstance().info(`Activation requires updated Google permissions for ${email}; browser sign-in remains a separate action.`);
                    vscode.window.showWarningMessage(i18n.t('service.permissionsRequired', { email }));
                    return 'authorizationRequired';
                }
                if (this.stateDbService.requiresAICodeScope(email)) {
                    const eligibility = await this.checkEligibility(email, tokens.accessToken);
                    if (eligibility.status !== 'eligible') {
                        const i18n = i18n_service_1.I18nService.getInstance();
                        vscode.window.showWarningMessage(i18n.t(eligibility.status === 'verificationRequired'
                            ? 'service.accountVerificationRequired' : eligibility.status === 'unknown' ? 'service.eligibilityUnknown' : 'service.accountNotEligible', { email, reason: eligibility.reason ?? '' }));
                        return 'eligibilityRequired';
                    }
                }
                logger_1.Logger.getInstance().info(`Token refreshed successfully for ${email}`);
            }
            catch (e) {
                logger_1.Logger.getInstance().error(`Failed to refresh token for ${email}`, e);
                const i18n = i18n_service_1.I18nService.getInstance();
                const needsLogin = e instanceof auth_service_1.OAuthRefreshError && e.oauthError === 'invalid_grant';
                vscode.window.showErrorMessage(i18n.t(needsLogin ? 'service.sessionExpiredFailed' : 'service.loginCheckFailed', { email, error: e?.message ?? '' }));
                if (needsLogin) {
                    await this.accountRepo.updateAccount(email, { status: account_model_1.AccountStatus.TOKEN_EXPIRED });
                }
                return 'error';
            }
        }
        // Ensure device profile exists (generate if missing — for accounts added before this feature)
        let deviceProfile = await this.accountRepo.getDeviceProfile(email);
        if (!deviceProfile) {
            logger_1.Logger.getInstance().info(`No device profile found for ${email}. Generating one now...`);
            deviceProfile = (0, device_profile_model_1.generateDeviceProfile)();
            await this.accountRepo.storeDeviceProfile(email, deviceProfile);
        }
        else if (!deviceProfile.firstSessionDate) {
            // Backward compatibility: older profiles lack firstSessionDate.
            // Generate only the missing field; keep all other IDs stable.
            const { generatePlausibleFirstSessionDate } = await Promise.resolve().then(() => __importStar(require('../../core/domain/models/device-profile.model')));
            deviceProfile.firstSessionDate = generatePlausibleFirstSessionDate();
            await this.accountRepo.storeDeviceProfile(email, deviceProfile);
            logger_1.Logger.getInstance().info(`Migrated device profile for ${email}: added firstSessionDate.`);
        }
        // Inject into Database (tokens + device profile + telemetry)
        const result = await this.stateDbService.injectAccountState(account, tokens, deviceProfile, requireConfirmation);
        if (result === 'error') {
            const i18n = i18n_service_1.I18nService.getInstance();
            vscode.window.showErrorMessage(i18n.t('service.switchFailed', { email }));
        }
        return result;
    }
    async getAccountAuthorizationStatus(email) {
        const account = await this.accountRepo.getAccount(email);
        const tokens = await this.accountRepo.getTokens(email);
        if (!tokens || account?.status === account_model_1.AccountStatus.TOKEN_EXPIRED) {
            return 'needsLogin';
        }
        if (!this.stateDbService.requiresAICodeScope(email)) {
            return 'ready';
        }
        if (!tokens.scopes) {
            return 'unknown';
        }
        return tokens.scopes.includes(app_constants_1.OAUTH.AICODE_SCOPE) ? 'ready' : 'needsPermissions';
    }
    async checkEligibility(email, accessToken) {
        const result = await this.eligibilityService.check(accessToken);
        const { verificationUrl, ...stored } = result;
        if ((0, eligibility_service_1.isGoogleVerificationUrl)(verificationUrl)) {
            this.verificationUrls.set(email, verificationUrl);
        }
        else {
            this.verificationUrls.delete(email);
        }
        await this.accountRepo.updateAccount(email, { eligibility: stored });
        return result;
    }
    async verifyAccountEligibilityWorkflow(email, openBrowser = true) {
        const i18n = i18n_service_1.I18nService.getInstance();
        if (this._isSwitching || this._isAuthorizing) {
            vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress'));
            return;
        }
        this._isAuthorizing = true;
        try {
            const previous = await this.accountRepo.getTokens(email);
            if (!previous) {
                throw new Error(i18n.t('service.missingLoginData', { email }));
            }
            const refreshed = await this.authService.refreshAccessToken(previous.refreshToken);
            const profile = await this.authService.fetchUserProfile(refreshed.accessToken);
            if (profile.email.toLowerCase() !== email.toLowerCase()) {
                throw new Error(i18n.t('service.reAuthEmailMismatch', { expected: email, actual: profile.email }));
            }
            const tokens = { accessToken: refreshed.accessToken, refreshToken: refreshed.refreshToken,
                expiresAt: Math.floor(Date.now() / 1000) + refreshed.expiresIn, scopes: refreshed.scopes };
            await this.accountRepo.storeTokensIfUnchanged(email, tokens, previous);
            const result = await this.checkEligibility(email, tokens.accessToken);
            if (result.status === 'eligible') {
                vscode.window.showInformationMessage(i18n.t('service.accountEligibilityReady', { email }));
            }
            else if (openBrowser && result.status === 'verificationRequired' && (0, eligibility_service_1.isGoogleVerificationUrl)(result.verificationUrl)) {
                vscode.window.showInformationMessage(i18n.t('service.completeAccountVerification', { email }));
                const verificationUrl = new URL(result.verificationUrl);
                if (!verificationUrl.searchParams.get('authuser')) {
                    verificationUrl.searchParams.set('authuser', email);
                }
                await vscode.env.openExternal(vscode.Uri.parse(verificationUrl.toString()));
            }
            else {
                vscode.window.showWarningMessage(i18n.t('service.accountNotEligible', { email, reason: result.reason ?? '' }));
            }
        }
        catch (error) {
            logger_1.Logger.getInstance().error(`Could not check Antigravity eligibility for ${email}`, error);
            vscode.window.showErrorMessage(i18n.t('service.loginCheckFailed', { email, error: error instanceof Error ? error.message : '' }));
        }
        finally {
            this._isAuthorizing = false;
            this._onAccountsChanged.fire();
        }
    }
    /** Check legacy saved grants silently; checking never starts browser authentication. */
    async checkSavedAuthorizations(force = false) {
        if (this._checkingAuthorizations) {
            await this._checkingAuthorizations;
            if (!force) {
                return;
            }
        }
        this._checkingAuthorizations = this.checkUnknownAuthorizations(force);
        try {
            await this._checkingAuthorizations;
        }
        finally {
            this._checkingAuthorizations = undefined;
        }
    }
    async checkUnknownAuthorizations(force) {
        const accounts = await this.accountRepo.getAllAccounts();
        let changed = false;
        const statusUpdates = [];
        await Promise.all(accounts.map(async (account) => {
            const status = await this.getAccountAuthorizationStatus(account.email);
            const previous = await this.accountRepo.getTokens(account.email);
            if (!previous) {
                return;
            }
            if (!force && status === 'ready' && previous.expiresAt > Math.floor(Date.now() / 1000) + 300) {
                if (this.stateDbService.requiresAICodeScope(account.email) && (!account.eligibility
                    || Date.now() - Date.parse(account.eligibility.checkedAt) > 5 * 60 * 1000)) {
                    try {
                        await this.checkEligibility(account.email, previous.accessToken);
                        changed = true;
                    }
                    catch {
                        logger_1.Logger.getInstance().warn(`Could not check Antigravity eligibility for ${account.email}.`);
                    }
                }
                return;
            }
            try {
                const refreshed = await this.authService.refreshAccessToken(previous.refreshToken);
                const profile = await this.authService.fetchUserProfile(refreshed.accessToken);
                if (profile.email.toLowerCase() !== account.email.toLowerCase()) {
                    logger_1.Logger.getInstance().warn(`Saved login identity differs from ${account.email}; it was not updated.`);
                    statusUpdates.push({ email: account.email, status: account_model_1.AccountStatus.TOKEN_EXPIRED });
                    return;
                }
                const tokens = { accessToken: refreshed.accessToken, refreshToken: refreshed.refreshToken,
                    expiresAt: Math.floor(Date.now() / 1000) + refreshed.expiresIn, scopes: refreshed.scopes };
                if (!await this.accountRepo.storeTokensIfUnchanged(account.email, tokens, previous)) {
                    return;
                }
                changed = true;
                if (this.stateDbService.requiresAICodeScope(account.email) && tokens.scopes?.includes(app_constants_1.OAUTH.AICODE_SCOPE)) {
                    await this.checkEligibility(account.email, tokens.accessToken);
                }
                if (account.status === account_model_1.AccountStatus.TOKEN_EXPIRED) {
                    statusUpdates.push({ email: account.email, status: account_model_1.AccountStatus.ACTIVE });
                }
                logger_1.Logger.getInstance().info(`Checked saved authorization for ${account.email}: ${tokens.scopes?.includes(app_constants_1.OAUTH.AICODE_SCOPE) ? 'ready' : 'needsPermissions'}.`);
            }
            catch (error) {
                if (error instanceof auth_service_1.OAuthRefreshError && error.oauthError === 'invalid_grant') {
                    statusUpdates.push({ email: account.email, status: account_model_1.AccountStatus.TOKEN_EXPIRED });
                }
                logger_1.Logger.getInstance().warn(`Could not check saved authorization for ${account.email}; keeping existing credentials.`);
            }
        }));
        for (const update of statusUpdates) {
            await this.accountRepo.updateAccount(update.email, { status: update.status });
            changed = true;
        }
        if (changed) {
            this._onAccountsChanged.fire();
        }
    }
    async verifyAccountSwitchOnStartup() {
        try {
            await this.stateDbService.verifyPendingSwitch();
        }
        catch (error) {
            logger_1.Logger.getInstance().error('Failed to verify the account switch after restart', error);
        }
        this._onAccountsChanged.fire();
    }
    /**
     * Get the currently active account email directly from Antigravity's state database.
     * Does NOT rely on the tool's local database.
     */
    async getActiveAntigravityEmail() {
        try {
            return await this.stateDbService.readCurrentAntigravityEmail();
        }
        catch (error) {
            logger_1.Logger.getInstance().error('Failed to read active account from Antigravity', error);
            return undefined;
        }
    }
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
    async refreshBalancesWorkflow(notify = true, options) {
        // ── Guard: Prevent concurrent or rapid-fire refreshes ──
        if (this._isRefreshing) {
            logger_1.Logger.getInstance().info('Refresh already in progress, ignoring duplicate request.');
            if (notify) {
                const i18n = i18n_service_1.I18nService.getInstance();
                vscode.window.showInformationMessage(i18n.t('service.refreshInProgress'));
            }
            return;
        }
        const now = Date.now();
        const elapsed = now - this._lastRefreshTime;
        if (elapsed < AccountService.REFRESH_COOLDOWN_MS) {
            const remainingSec = Math.ceil((AccountService.REFRESH_COOLDOWN_MS - elapsed) / 1000);
            logger_1.Logger.getInstance().info(`Refresh cooldown active. ${remainingSec}s remaining.`);
            if (notify) {
                const i18n = i18n_service_1.I18nService.getInstance();
                vscode.window.showInformationMessage(i18n.t('service.refreshCooldown', { seconds: remainingSec }));
            }
            return;
        }
        this._isRefreshing = true;
        this._lastRefreshTime = now;
        try {
            let accounts = await this.accountRepo.getAllAccounts();
            if (accounts.length === 0) {
                this._isRefreshing = false;
                return;
            }
            // Filter to specific accounts if requested (e.g., search-filtered refresh)
            if (options?.onlyEmails && options.onlyEmails.length > 0) {
                const filterSet = new Set(options.onlyEmails.map(e => e.toLowerCase()));
                accounts = accounts.filter(a => filterSet.has(a.email.toLowerCase()));
                if (accounts.length === 0) {
                    this._isRefreshing = false;
                    return;
                }
            }
            // Reorder accounts to match UI display order if provided
            if (options?.orderedEmails && options.orderedEmails.length > 0) {
                const emailOrder = options.orderedEmails.map(e => e.toLowerCase());
                accounts = [...accounts].sort((a, b) => {
                    const aIdx = emailOrder.indexOf(a.email.toLowerCase());
                    const bIdx = emailOrder.indexOf(b.email.toLowerCase());
                    const aPos = aIdx === -1 ? emailOrder.length : aIdx;
                    const bPos = bIdx === -1 ? emailOrder.length : bIdx;
                    return aPos - bPos;
                });
            }
            let successCount = 0;
            let failureCount = 0;
            const config = extension_config_1.ExtensionConfig.getInstance();
            let accountsProcessed = 0;
            for (const account of accounts) {
                // ── Check for cancellation ──
                if (options?.signal?.aborted) {
                    logger_1.Logger.getInstance().info('Refresh cancelled by user.');
                    break;
                }
                // ── Anti-Ban: Random delay between accounts (200ms to 4s) ──
                if (accountsProcessed > 0) {
                    const delay = Math.floor(Math.random() * (4000 - 200 + 1)) + 200;
                    logger_1.Logger.getInstance().debug(`Anti-ban: Sleeping for ${delay}ms before refreshing ${account.email}`);
                    await new Promise(resolve => {
                        const timer = setTimeout(resolve, delay);
                        options?.signal?.addEventListener('abort', () => {
                            clearTimeout(timer);
                            resolve(undefined);
                        }, { once: true });
                    });
                    if (options?.signal?.aborted) {
                        logger_1.Logger.getInstance().info('Refresh cancelled during anti-ban delay.');
                        break;
                    }
                }
                accountsProcessed++;
                // Notify UI: this account is starting
                options?.onAccountStart?.(account.email);
                let tokens = await this.accountRepo.getTokens(account.email);
                if (!tokens) {
                    options?.onAccountDone?.(account.email);
                    continue;
                }
                const now = Math.floor(Date.now() / 1000);
                // Auto-refresh token if needed before API call
                if (tokens.expiresAt < (now + 300)) {
                    try {
                        const previousTokens = { ...tokens };
                        const newTokens = await this.authService.refreshAccessToken(tokens.refreshToken);
                        const refreshedTokens = { accessToken: newTokens.accessToken, refreshToken: newTokens.refreshToken,
                            expiresAt: Math.floor(Date.now() / 1000) + newTokens.expiresIn, scopes: newTokens.scopes };
                        tokens = await this.accountRepo.storeTokensIfUnchanged(account.email, refreshedTokens, previousTokens)
                            ? refreshedTokens : await this.accountRepo.getTokens(account.email);
                        if (!tokens) {
                            continue;
                        }
                    }
                    catch (e) {
                        logger_1.Logger.getInstance().warn(`Skipping balance fetch for ${account.email} due to expired token.`);
                        const status = e instanceof auth_service_1.OAuthRefreshError && e.oauthError === 'invalid_grant' ? account_model_1.AccountStatus.TOKEN_EXPIRED : account_model_1.AccountStatus.ERROR;
                        await this.accountRepo.updateAccount(account.email, { status });
                        options?.onAccountDone?.(account.email, undefined, status);
                        continue;
                    }
                }
                // Check cancellation again before API call
                if (options?.signal?.aborted) {
                    logger_1.Logger.getInstance().info('Refresh cancelled by user before API call.');
                    break;
                }
                // Fetch Balance
                const balanceInfo = await this.balanceService.getBalanceInfo(tokens.accessToken, account.projectId);
                let status = balanceInfo.hasError ? account_model_1.AccountStatus.ERROR : account_model_1.AccountStatus.ACTIVE;
                if (!balanceInfo.hasError) {
                    const values = Object.values(balanceInfo.balances);
                    const totalCredits = values.reduce((sum, val) => sum + (typeof val === 'number' ? val : (val?.value || 0)), 0);
                    if (values.length > 0 && totalCredits <= 0) {
                        status = account_model_1.AccountStatus.DEPLETED;
                    }
                    else if (totalCredits <= config.getLowCreditThreshold()) {
                        status = account_model_1.AccountStatus.LOW_BALANCE;
                    }
                    successCount++;
                }
                else {
                    failureCount++;
                }
                await this.accountRepo.updateAccount(account.email, {
                    balances: balanceInfo.balances,
                    plan: balanceInfo.plan,
                    ...(balanceInfo.projectId ? { projectId: balanceInfo.projectId } : {}),
                    status: status,
                    ...(!balanceInfo.hasError ? { lastRefreshedAt: new Date().toISOString() } : {})
                });
                // Notify UI: this account is done with updated data
                options?.onAccountDone?.(account.email, balanceInfo.balances, status);
            }
            const wasCancelled = !!options?.signal?.aborted;
            if (wasCancelled) {
                // Don't show "all refreshed" — show cancellation notice instead
                if (notify) {
                    const i18n = i18n_service_1.I18nService.getInstance();
                    vscode.window.showInformationMessage(i18n.t('accounts.refreshCancelled'));
                }
            }
            else if (notify && failureCount > 0) {
                vscode.window.showWarningMessage(i18n_service_1.I18nService.getInstance().t('notifications.refreshFailed', { count: failureCount }));
            }
            else if (notify && successCount > 0) {
                const i18n = i18n_service_1.I18nService.getInstance();
                vscode.window.showInformationMessage(i18n.t('notifications.refreshComplete'));
            }
            // Update global refresh timestamp
            if (!wasCancelled && failureCount === 0 && successCount > 0) {
                await this.accountRepo.setBalancesLastRefreshed(Date.now());
            }
            // Notify UI: all done
            options?.onComplete?.();
            this._onAccountsChanged.fire();
        }
        finally {
            this._isRefreshing = false;
        }
    }
    /**
     * Refreshes the balance for a single account.
     * Used when auto-refresh is disabled — only the active account gets updated.
     * Follows the same per-account logic as refreshBalancesWorkflow.
     */
    async refreshSingleAccountBalance(email, callbacks) {
        const account = await this.accountRepo.getAccount(email);
        if (!account)
            return;
        callbacks?.onStart?.(email);
        let tokens = await this.accountRepo.getTokens(email);
        if (!tokens) {
            callbacks?.onDone?.(email);
            return;
        }
        const now = Math.floor(Date.now() / 1000);
        // Auto-refresh token if needed before API call
        if (tokens.expiresAt < (now + 300)) {
            try {
                const previousTokens = { ...tokens };
                const newTokens = await this.authService.refreshAccessToken(tokens.refreshToken);
                const refreshedTokens = { accessToken: newTokens.accessToken, refreshToken: newTokens.refreshToken,
                    expiresAt: Math.floor(Date.now() / 1000) + newTokens.expiresIn, scopes: newTokens.scopes };
                tokens = await this.accountRepo.storeTokensIfUnchanged(email, refreshedTokens, previousTokens)
                    ? refreshedTokens : await this.accountRepo.getTokens(email);
                if (!tokens) {
                    callbacks?.onDone?.(email);
                    return;
                }
            }
            catch (e) {
                logger_1.Logger.getInstance().warn(`Skipping balance fetch for ${email}: expired token.`);
                const status = e instanceof auth_service_1.OAuthRefreshError && e.oauthError === 'invalid_grant' ? account_model_1.AccountStatus.TOKEN_EXPIRED : account_model_1.AccountStatus.ERROR;
                await this.accountRepo.updateAccount(email, { status });
                callbacks?.onDone?.(email, undefined, status);
                return;
            }
        }
        const config = extension_config_1.ExtensionConfig.getInstance();
        const balanceInfo = await this.balanceService.getBalanceInfo(tokens.accessToken, account.projectId);
        let status = balanceInfo.hasError ? account_model_1.AccountStatus.ERROR : account_model_1.AccountStatus.ACTIVE;
        if (!balanceInfo.hasError) {
            const values = Object.values(balanceInfo.balances);
            const totalCredits = values.reduce((sum, val) => sum + (typeof val === 'number' ? val : (val?.value || 0)), 0);
            if (values.length > 0 && totalCredits <= 0) {
                status = account_model_1.AccountStatus.DEPLETED;
            }
            else if (totalCredits <= config.getLowCreditThreshold()) {
                status = account_model_1.AccountStatus.LOW_BALANCE;
            }
        }
        await this.accountRepo.updateAccount(email, {
            balances: balanceInfo.balances,
            plan: balanceInfo.plan,
            ...(balanceInfo.projectId ? { projectId: balanceInfo.projectId } : {}),
            status: status,
            ...(!balanceInfo.hasError ? { lastRefreshedAt: new Date().toISOString() } : {})
        });
        callbacks?.onDone?.(email, balanceInfo.balances, status);
        // Update global refresh timestamp
        if (!balanceInfo.hasError) {
            await this.accountRepo.setBalancesLastRefreshed(Date.now());
        }
    }
    /**
     * Workflow: Re-authenticate an account with an expired token
     * Runs the OAuth flow again for the SAME email, verifies identity,
     * and updates stored tokens without losing any account data (alias, device profile, etc.).
     */
    async reAuthenticateWorkflow(email) {
        const i18n = i18n_service_1.I18nService.getInstance();
        if (this._isSwitching || this._isAuthorizing) {
            vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress'));
            return;
        }
        this._isAuthorizing = true;
        try {
            await vscode.window.withProgress({
                location: vscode.ProgressLocation.Notification,
                title: i18n.t('auth.reAuthenticating', { email }),
                cancellable: false
            }, async (progress) => {
                // 1. Run the OAuth login flow (opens browser)
                const { tokens, profile } = await this.authService.login(email);
                // 2. SECURITY CHECK: Verify the returned email matches the original account
                if (profile.email.toLowerCase() !== email.toLowerCase()) {
                    throw new Error(i18n.t('service.reAuthEmailMismatch', {
                        expected: email,
                        actual: profile.email
                    }));
                }
                if (this.stateDbService.requiresAICodeScope(email) && !tokens.scopes?.includes(app_constants_1.OAUTH.AICODE_SCOPE)) {
                    throw new Error(i18n.t('authService.missingPermissions'));
                }
                progress.report({ message: i18n.t('common.loading') });
                // 3. Update stored tokens (preserves all other account data)
                const expiresAt = Math.floor(Date.now() / 1000) + tokens.expiresIn;
                await this.accountRepo.storeTokens(email, {
                    accessToken: tokens.accessToken,
                    refreshToken: tokens.refreshToken,
                    expiresAt: expiresAt,
                    scopes: tokens.scopes
                });
                // 4. Update avatar if changed
                if (profile.picture) {
                    await this.accountRepo.updateAccount(email, {
                        avatarUrl: profile.picture
                    });
                }
                // 5. Reset status back to ACTIVE
                await this.accountRepo.updateAccount(email, {
                    status: account_model_1.AccountStatus.ACTIVE
                });
                if (this.stateDbService.requiresAICodeScope(email)) {
                    try {
                        await this.checkEligibility(email, tokens.accessToken);
                    }
                    catch {
                        logger_1.Logger.getInstance().warn(`Saved Google authorization for ${email}, but Antigravity eligibility could not be checked yet.`);
                    }
                }
                logger_1.Logger.getInstance().info(`Successfully re-authenticated ${email}`);
                vscode.window.showInformationMessage(i18n.t('service.reAuthSuccess', { email }));
                this._onAccountsChanged.fire();
                // 6. Silently refresh balances in the background
                this.refreshBalancesWorkflow(false).catch(() => { });
            });
        }
        catch (error) {
            logger_1.Logger.getInstance().error(`Re-authentication failed for ${email}`, error);
            vscode.window.showErrorMessage(i18n.t('service.reAuthFailed', { email, error: error.message }));
        }
        finally {
            this._isAuthorizing = false;
        }
    }
    /**
     * Workflow: Remove account
     * Prompts for confirmation and wipes data.
     */
    async removeAccountWorkflow(email) {
        const i18n = i18n_service_1.I18nService.getInstance();
        const actionYes = i18n.t('common.delete');
        const choice = await vscode.window.showWarningMessage(i18n.t('accounts.confirmDelete') + ` (${email})`, { modal: true, detail: i18n.t('accounts.deleteWarning') }, actionYes);
        if (choice === actionYes) {
            await this.accountRepo.removeAccount(email);
            vscode.window.showInformationMessage(i18n.t('service.accountRemoved', { email }));
            // We no longer need to check or clear the active account in local DB
            // because it is dynamically read from Antigravity.
            this._onAccountsChanged.fire();
        }
    }
}
exports.AccountService = AccountService;
//# sourceMappingURL=account.service.js.map