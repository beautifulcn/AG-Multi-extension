/**
 * Account Service (Use Cases / Logic)
 * 
 * Orchestrates the interactions between Auth, API, and DB services.
 * Implements the core workflows of the extension.
 */

import * as vscode from 'vscode';
import { AuthService, OAuthRefreshError } from '../../infrastructure/auth/auth.service';
import { BalanceService } from '../../infrastructure/api/balance.service';
import { IAccountRepository } from '../../core/domain/repositories/account.repository';
import { StateDbService, SwitchStartResult } from '../../infrastructure/storage/state-db.service';
import { Logger } from '../../core/utils/logger';
import { I18nService } from '../../i18n/i18n.service';
import { AccountBalances, AccountStatus, AccountTokens, AccountAuthorizationStatus } from '../../core/domain/models/account.model';
import { ExtensionConfig } from '../../core/config/extension.config';
import { generateDeviceProfile } from '../../core/domain/models/device-profile.model';
import { OAUTH } from '../../core/constants/app.constants';
import { EligibilityService, EligibilityResult, isGoogleVerificationUrl } from '../../infrastructure/api/eligibility.service';

export class AccountService {
  private _onAccountsChanged = new vscode.EventEmitter<void>();
  public readonly onAccountsChanged = this._onAccountsChanged.event;

  /** Manually fire the accounts changed event (e.g. after import) */
  public emitAccountsChanged(): void {
    this._onAccountsChanged.fire();
  }

  /** Timestamp of the last successful refresh start (ms) */
  private _lastRefreshTime: number = 0;
  /** Minimum interval between refreshes in milliseconds (30 seconds) */
  private static readonly REFRESH_COOLDOWN_MS = 30_000;
  /** Whether a refresh is currently in progress */
  private _isRefreshing: boolean = false;
  private _isSwitching = false;
  private _isAuthorizing = false;
  private _checkingAuthorizations?: Promise<void>;
  private readonly verificationUrls = new Map<string, string>();

  constructor(
    private authService: AuthService,
    private balanceService: BalanceService,
    private accountRepo: IAccountRepository,
    private stateDbService: StateDbService,
    private eligibilityService = new EligibilityService()
  ) {}

  /**
   * Workflow: Add a new Google account
   * Authenticates, fetches initial balance (fails gracefully), and saves locally.
   */
  async addAccountWorkflow(): Promise<void> {
    const i18n = I18nService.getInstance();
    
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
        const config = ExtensionConfig.getInstance();
        let finalStatus = balanceInfo.hasError ? AccountStatus.ERROR : AccountStatus.ACTIVE;
        
        let totalCredits = 0;
        if (!balanceInfo.hasError) {
          const values = Object.values(balanceInfo.balances);
          totalCredits = values.reduce<number>((sum, val) => sum + (typeof val === 'number' ? val : (val?.value || 0)), 0);

          if (values.length > 0 && totalCredits <= 0) {finalStatus = AccountStatus.DEPLETED;}
          else if (totalCredits <= config.getLowCreditThreshold()) {finalStatus = AccountStatus.LOW_BALANCE;}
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
          const deviceProfile = generateDeviceProfile();
          await this.accountRepo.storeDeviceProfile(profile.email, deviceProfile);
          Logger.getInstance().info(`Generated new device profile for ${profile.email}`);
        }

        // 6. Notify User
        if (balanceInfo.hasError) {
          vscode.window.showWarningMessage(i18n.t('service.accountAddedErrorBalance', { email: profile.email }));
        } else {
          const formattedBalances = Object.entries(balanceInfo.balances).map(([k, v]) => `${k}: ${v}`).join(' | ');
          vscode.window.showInformationMessage(i18n.t('service.accountAddedSuccess', { email: profile.email, balances: formattedBalances }));
        }
        
        this._onAccountsChanged.fire();
      });
    } catch (error) {
      Logger.getInstance().error('Add account workflow failed', error);
      vscode.window.showErrorMessage(i18n.t('service.accountAddError', { error: error instanceof Error ? error.message : String(error) }));
    }
  }

  /**
   * Workflow: Switch active account
   * Verifies identity and permissions, upgrades older grants, then schedules a restart.
   */
  async switchAccountWorkflow(email: string, requireConfirmation = true): Promise<SwitchStartResult> {
    const i18n = I18nService.getInstance();
    if (this._isSwitching || this._isAuthorizing) {
      vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress'));
      return 'cancelled';
    }
    this._isSwitching = true;
    try {
      return await vscode.window.withProgress({ location: vscode.ProgressLocation.Notification,
        title: i18n.t('service.checkingSavedLogin', { email }), cancellable: false }, () => this.prepareAccountSwitch(email, requireConfirmation));
    } catch (error) {
      Logger.getInstance().error(`Account switch preparation failed for ${email}`, error);
      vscode.window.showErrorMessage(i18n.t('service.switchFailed', { email }));
      return 'error';
    } finally {
      this._isSwitching = false;
      this._onAccountsChanged.fire();
    }
  }

  private async prepareAccountSwitch(email: string, requireConfirmation: boolean): Promise<SwitchStartResult> {
    const account = await this.accountRepo.getAccount(email);
    if (!account) {return 'error';}

    let tokens = await this.accountRepo.getTokens(email);
    if (!tokens) {
      const i18n = I18nService.getInstance();
      vscode.window.showErrorMessage(i18n.t('service.missingLoginData', { email }));
      return 'error';
    }

    // Refresh on every switch and verify Google's returned identity. Cached
    // account labels alone cannot prove that the saved refresh token is theirs.
    {
      Logger.getInstance().info(`Refreshing and validating the target account before switching: ${email}`);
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
          const i18n = I18nService.getInstance();
          vscode.window.showErrorMessage(i18n.t('service.reAuthEmailMismatch', { actual: profile.email, expected: account.email }));
          return 'error';
        }
        await this.accountRepo.storeTokens(email, tokens);
        await this.accountRepo.updateAccount(email, { name: profile.name, ...(profile.picture ? { avatarUrl: profile.picture } : {}),
          ...(account.status === AccountStatus.TOKEN_EXPIRED ? { status: AccountStatus.ACTIVE } : {}) });
        account.name = profile.name;
        if (profile.picture) {account.avatarUrl = profile.picture;}
        if (this.stateDbService.requiresAICodeScope(email) && !tokens.scopes?.includes(OAUTH.AICODE_SCOPE)) {
          const i18n = I18nService.getInstance();
          Logger.getInstance().info(`Activation requires updated Google permissions for ${email}; browser sign-in remains a separate action.`);
          vscode.window.showWarningMessage(i18n.t('service.permissionsRequired', { email }));
          return 'authorizationRequired';
        }
        if (this.stateDbService.requiresAICodeScope(email)) {
          const eligibility = await this.checkEligibility(email, tokens.accessToken);
          if (eligibility.status !== 'eligible') {
            const i18n = I18nService.getInstance();
            vscode.window.showWarningMessage(i18n.t(eligibility.status === 'verificationRequired'
              ? 'service.accountVerificationRequired' : eligibility.status === 'unknown' ? 'service.eligibilityUnknown' : 'service.accountNotEligible',
              { email, reason: eligibility.reason ?? '' }));
            return 'eligibilityRequired';
          }
        }
        Logger.getInstance().info(`Token refreshed successfully for ${email}`);
      } catch (e) {
        Logger.getInstance().error(`Failed to refresh token for ${email}`, e);
        const i18n = I18nService.getInstance();
        const needsLogin = e instanceof OAuthRefreshError && e.oauthError === 'invalid_grant';
        vscode.window.showErrorMessage(i18n.t(needsLogin ? 'service.sessionExpiredFailed' : 'service.loginCheckFailed', { email, error: e instanceof Error ? e.message : String(e) }));
        if (needsLogin) {await this.accountRepo.updateAccount(email, { status: AccountStatus.TOKEN_EXPIRED });}
        return 'error';
      }
    }

    // Ensure device profile exists (generate if missing — for accounts added before this feature)
    let deviceProfile = await this.accountRepo.getDeviceProfile(email);
    if (!deviceProfile) {
      Logger.getInstance().info(`No device profile found for ${email}. Generating one now...`);
      deviceProfile = generateDeviceProfile();
      await this.accountRepo.storeDeviceProfile(email, deviceProfile);
    } else if (!deviceProfile.firstSessionDate) {
      // Backward compatibility: older profiles lack firstSessionDate.
      // Generate only the missing field; keep all other IDs stable.
      const { generatePlausibleFirstSessionDate } = await import('../../core/domain/models/device-profile.model');
      deviceProfile.firstSessionDate = generatePlausibleFirstSessionDate();
      await this.accountRepo.storeDeviceProfile(email, deviceProfile);
      Logger.getInstance().info(`Migrated device profile for ${email}: added firstSessionDate.`);
    }

    // Inject into Database (tokens + device profile + telemetry)
    const result = await this.stateDbService.injectAccountState(account, tokens, deviceProfile, requireConfirmation);
    
    if (result === 'error') {
      const i18n = I18nService.getInstance();
      vscode.window.showErrorMessage(i18n.t('service.switchFailed', { email }));
    }
    return result;
  }

  async getAccountAuthorizationStatus(email: string): Promise<AccountAuthorizationStatus> {
    const account = await this.accountRepo.getAccount(email);
    const tokens = await this.accountRepo.getTokens(email);
    if (!tokens || account?.status === AccountStatus.TOKEN_EXPIRED) {return 'needsLogin';}
    if (!this.stateDbService.requiresAICodeScope(email)) {return 'ready';}
    if (!tokens.scopes) {return 'unknown';}
    return tokens.scopes.includes(OAUTH.AICODE_SCOPE) ? 'ready' : 'needsPermissions';
  }

  private async checkEligibility(email: string, accessToken: string): Promise<EligibilityResult> {
    const result = await this.eligibilityService.check(accessToken);
    const { verificationUrl, ...stored } = result;
    if (isGoogleVerificationUrl(verificationUrl)) {this.verificationUrls.set(email, verificationUrl);}
    else {this.verificationUrls.delete(email);}
    await this.accountRepo.updateAccount(email, { eligibility: stored });
    return result;
  }

  async verifyAccountEligibilityWorkflow(email: string, openBrowser = true): Promise<void> {
    const i18n = I18nService.getInstance();
    if (this._isSwitching || this._isAuthorizing) {vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress')); return;}
    this._isAuthorizing = true;
    try {
      const previous = await this.accountRepo.getTokens(email);
      if (!previous) {throw new Error(i18n.t('service.missingLoginData', { email }));}
      const refreshed = await this.authService.refreshAccessToken(previous.refreshToken);
      const profile = await this.authService.fetchUserProfile(refreshed.accessToken);
      if (profile.email.toLowerCase() !== email.toLowerCase()) {throw new Error(i18n.t('service.reAuthEmailMismatch', { expected: email, actual: profile.email }));}
      const tokens = { accessToken: refreshed.accessToken, refreshToken: refreshed.refreshToken,
        expiresAt: Math.floor(Date.now() / 1000) + refreshed.expiresIn, scopes: refreshed.scopes };
      await this.accountRepo.storeTokensIfUnchanged(email, tokens, previous);
      const result = await this.checkEligibility(email, tokens.accessToken);
      if (result.status === 'eligible') {vscode.window.showInformationMessage(i18n.t('service.accountEligibilityReady', { email }));}
      else if (openBrowser && result.status === 'verificationRequired' && isGoogleVerificationUrl(result.verificationUrl)) {
        vscode.window.showInformationMessage(i18n.t('service.completeAccountVerification', { email }));
        const verificationUrl = new URL(result.verificationUrl);
        if (!verificationUrl.searchParams.get('authuser')) {verificationUrl.searchParams.set('authuser', email);}
        await vscode.env.openExternal(vscode.Uri.parse(verificationUrl.toString()));
      } else {vscode.window.showWarningMessage(i18n.t('service.accountNotEligible', { email, reason: result.reason ?? '' }));}
    } catch (error) {
      Logger.getInstance().error(`Could not check Antigravity eligibility for ${email}`, error);
      vscode.window.showErrorMessage(i18n.t('service.loginCheckFailed', { email, error: error instanceof Error ? error.message : '' }));
    } finally { this._isAuthorizing = false; this._onAccountsChanged.fire(); }
  }

  /** Check legacy saved grants silently; checking never starts browser authentication. */
  async checkSavedAuthorizations(force = false): Promise<void> {
    if (this._checkingAuthorizations) {
      await this._checkingAuthorizations;
      if (!force) {return;}
    }
    this._checkingAuthorizations = this.checkUnknownAuthorizations(force);
    try { await this._checkingAuthorizations; }
    finally { this._checkingAuthorizations = undefined; }
  }

  private async checkUnknownAuthorizations(force: boolean): Promise<void> {
    const accounts = await this.accountRepo.getAllAccounts();
    let changed = false;
    const statusUpdates: Array<{ email: string; status: AccountStatus }> = [];
    await Promise.all(accounts.map(async account => {
      const status = await this.getAccountAuthorizationStatus(account.email);
      const previous = await this.accountRepo.getTokens(account.email);
      if (!previous) {return;}
      if (!force && status === 'ready' && previous.expiresAt > Math.floor(Date.now() / 1000) + 300) {
        if (this.stateDbService.requiresAICodeScope(account.email) && (!account.eligibility
          || Date.now() - Date.parse(account.eligibility.checkedAt) > 5 * 60 * 1000)) {
          try { await this.checkEligibility(account.email, previous.accessToken); changed = true; }
          catch { Logger.getInstance().warn(`Could not check Antigravity eligibility for ${account.email}.`); }
        }
        return;
      }
      try {
        const refreshed = await this.authService.refreshAccessToken(previous.refreshToken);
        const profile = await this.authService.fetchUserProfile(refreshed.accessToken);
        if (profile.email.toLowerCase() !== account.email.toLowerCase()) {
          Logger.getInstance().warn(`Saved login identity differs from ${account.email}; it was not updated.`);
          statusUpdates.push({ email: account.email, status: AccountStatus.TOKEN_EXPIRED });
          return;
        }
        const tokens: AccountTokens = { accessToken: refreshed.accessToken, refreshToken: refreshed.refreshToken,
          expiresAt: Math.floor(Date.now() / 1000) + refreshed.expiresIn, scopes: refreshed.scopes };
        if (!await this.accountRepo.storeTokensIfUnchanged(account.email, tokens, previous)) {return;}
        changed = true;
        if (this.stateDbService.requiresAICodeScope(account.email) && tokens.scopes?.includes(OAUTH.AICODE_SCOPE)) {
          await this.checkEligibility(account.email, tokens.accessToken);
        }
        if (account.status === AccountStatus.TOKEN_EXPIRED) {statusUpdates.push({ email: account.email, status: AccountStatus.ACTIVE });}
        Logger.getInstance().info(`Checked saved authorization for ${account.email}: ${tokens.scopes?.includes(OAUTH.AICODE_SCOPE) ? 'ready' : 'needsPermissions'}.`);
      } catch (error) {
        if (error instanceof OAuthRefreshError && error.oauthError === 'invalid_grant') {
          statusUpdates.push({ email: account.email, status: AccountStatus.TOKEN_EXPIRED });
        }
        Logger.getInstance().warn(`Could not check saved authorization for ${account.email}; keeping existing credentials.`);
      }
    }));
    for (const update of statusUpdates) {await this.accountRepo.updateAccount(update.email, { status: update.status }); changed = true;}
    if (changed) {this._onAccountsChanged.fire();}
  }

  async verifyAccountSwitchOnStartup(): Promise<void> {
    try { await this.stateDbService.verifyPendingSwitch(); }
    catch (error) { Logger.getInstance().error('Failed to verify the account switch after restart', error); }
    this._onAccountsChanged.fire();
  }

  /**
   * Get the currently active account email directly from Antigravity's state database.
   * Does NOT rely on the tool's local database.
   */
  async getActiveAntigravityEmail(): Promise<string | null | undefined> {
    try {
      return await this.stateDbService.readCurrentAntigravityEmail();
    } catch (error) {
      Logger.getInstance().error('Failed to read active account from Antigravity', error);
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
  async refreshBalancesWorkflow(
    notify: boolean = true,
    options?: {
      onAccountStart?: (email: string) => void;
      onAccountDone?: (email: string, updatedBalances?: AccountBalances, updatedStatus?: AccountStatus) => void;
      onComplete?: () => void;
      signal?: AbortSignal;
      orderedEmails?: string[];
      onlyEmails?: string[];
    }
  ): Promise<void> {
    // ── Guard: Prevent concurrent or rapid-fire refreshes ──
    if (this._isRefreshing) {
      Logger.getInstance().info('Refresh already in progress, ignoring duplicate request.');
      if (notify) {
        const i18n = I18nService.getInstance();
        vscode.window.showInformationMessage(i18n.t('service.refreshInProgress'));
      }
      return;
    }

    const now = Date.now();
    const elapsed = now - this._lastRefreshTime;
    if (elapsed < AccountService.REFRESH_COOLDOWN_MS) {
      const remainingSec = Math.ceil((AccountService.REFRESH_COOLDOWN_MS - elapsed) / 1000);
      Logger.getInstance().info(`Refresh cooldown active. ${remainingSec}s remaining.`);
      if (notify) {
        const i18n = I18nService.getInstance();
        vscode.window.showInformationMessage(i18n.t('service.refreshCooldown', { seconds: remainingSec }));
      }
      return;
    }

    this._isRefreshing = true;
    this._lastRefreshTime = now;

    try {
    let accounts = await this.accountRepo.getAllAccounts();
    if (accounts.length === 0) { this._isRefreshing = false; return; }

    // Filter to specific accounts if requested (e.g., search-filtered refresh)
    if (options?.onlyEmails && options.onlyEmails.length > 0) {
      const filterSet = new Set(options.onlyEmails.map(e => e.toLowerCase()));
      accounts = accounts.filter(a => filterSet.has(a.email.toLowerCase()));
      if (accounts.length === 0) { this._isRefreshing = false; return; }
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
    const config = ExtensionConfig.getInstance();
    let accountsProcessed = 0;

    for (const account of accounts) {
      // ── Check for cancellation ──
      if (options?.signal?.aborted) {
        Logger.getInstance().info('Refresh cancelled by user.');
        break;
      }

      // ── Anti-Ban: Random delay between accounts (200ms to 4s) ──
      if (accountsProcessed > 0) {
        const delay = Math.floor(Math.random() * (4000 - 200 + 1)) + 200;
        Logger.getInstance().debug(`Anti-ban: Sleeping for ${delay}ms before refreshing ${account.email}`);
        
        await new Promise(resolve => {
          const timer = setTimeout(resolve, delay);
          options?.signal?.addEventListener('abort', () => {
            clearTimeout(timer);
            resolve(undefined);
          }, { once: true });
        });

        if (options?.signal?.aborted) {
          Logger.getInstance().info('Refresh cancelled during anti-ban delay.');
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
           if (!tokens) {continue;}
         } catch(e) {
           Logger.getInstance().warn(`Skipping balance fetch for ${account.email} due to expired token.`);
           const status = e instanceof OAuthRefreshError && e.oauthError === 'invalid_grant' ? AccountStatus.TOKEN_EXPIRED : AccountStatus.ERROR;
           await this.accountRepo.updateAccount(account.email, { status });
           options?.onAccountDone?.(account.email, undefined, status);
           continue; 
         }
      }

      // Check cancellation again before API call
      if (options?.signal?.aborted) {
        Logger.getInstance().info('Refresh cancelled by user before API call.');
        break;
      }

      // Fetch Balance
      const balanceInfo = await this.balanceService.getBalanceInfo(tokens.accessToken, account.projectId);
      
      let status = balanceInfo.hasError ? AccountStatus.ERROR : AccountStatus.ACTIVE;
      
      if (!balanceInfo.hasError) {
        const values = Object.values(balanceInfo.balances);
        const totalCredits = values.reduce<number>((sum, val) => sum + (typeof val === 'number' ? val : (val?.value || 0)), 0);

        if (values.length > 0 && totalCredits <= 0) {
          status = AccountStatus.DEPLETED;
        } else if (totalCredits <= config.getLowCreditThreshold()) {
          status = AccountStatus.LOW_BALANCE;
        }
        successCount++;
      } else {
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
        const i18n = I18nService.getInstance();
        vscode.window.showInformationMessage(i18n.t('accounts.refreshCancelled'));
      }
    } else if (notify && failureCount > 0) {
      vscode.window.showWarningMessage(I18nService.getInstance().t('notifications.refreshFailed', { count: failureCount }));
    } else if (notify && successCount > 0) {
      const i18n = I18nService.getInstance();
      vscode.window.showInformationMessage(i18n.t('notifications.refreshComplete'));
    }
    
    // Update global refresh timestamp
    if (!wasCancelled && failureCount === 0 && successCount > 0) {
      await this.accountRepo.setBalancesLastRefreshed(Date.now());
    }
    
    // Notify UI: all done
    options?.onComplete?.();
    
    this._onAccountsChanged.fire();
    } finally {
      this._isRefreshing = false;
    }
  }

  /**
   * Refreshes the balance for a single account.
   * Used when auto-refresh is disabled — only the active account gets updated.
   * Follows the same per-account logic as refreshBalancesWorkflow.
   */
  async refreshSingleAccountBalance(
    email: string,
    callbacks?: {
      onStart?: (email: string) => void;
      onDone?: (email: string, balances?: AccountBalances, status?: AccountStatus) => void;
    }
  ): Promise<void> {
    const account = await this.accountRepo.getAccount(email);
    if (!account) {return;}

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
        if (!tokens) {callbacks?.onDone?.(email); return;}
      } catch (e) {
        Logger.getInstance().warn(`Skipping balance fetch for ${email}: expired token.`);
        const status = e instanceof OAuthRefreshError && e.oauthError === 'invalid_grant' ? AccountStatus.TOKEN_EXPIRED : AccountStatus.ERROR;
        await this.accountRepo.updateAccount(email, { status });
        callbacks?.onDone?.(email, undefined, status);
        return;
      }
    }

    const config = ExtensionConfig.getInstance();
    const balanceInfo = await this.balanceService.getBalanceInfo(tokens.accessToken, account.projectId);

    let status = balanceInfo.hasError ? AccountStatus.ERROR : AccountStatus.ACTIVE;

    if (!balanceInfo.hasError) {
      const values = Object.values(balanceInfo.balances);
      const totalCredits = values.reduce<number>((sum, val) => sum + (typeof val === 'number' ? val : (val?.value || 0)), 0);

      if (values.length > 0 && totalCredits <= 0) {
        status = AccountStatus.DEPLETED;
      } else if (totalCredits <= config.getLowCreditThreshold()) {
        status = AccountStatus.LOW_BALANCE;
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
    if (!balanceInfo.hasError) {await this.accountRepo.setBalancesLastRefreshed(Date.now());}
  }

  /**
   * Workflow: Re-authenticate an account with an expired token
   * Runs the OAuth flow again for the SAME email, verifies identity,
   * and updates stored tokens without losing any account data (alias, device profile, etc.).
   */
  async reAuthenticateWorkflow(email: string): Promise<void> {
    const i18n = I18nService.getInstance();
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
        if (this.stateDbService.requiresAICodeScope(email) && !tokens.scopes?.includes(OAUTH.AICODE_SCOPE)) {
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
          status: AccountStatus.ACTIVE
        });
        if (this.stateDbService.requiresAICodeScope(email)) {
          try { await this.checkEligibility(email, tokens.accessToken); }
          catch { Logger.getInstance().warn(`Saved Google authorization for ${email}, but Antigravity eligibility could not be checked yet.`); }
        }

        Logger.getInstance().info(`Successfully re-authenticated ${email}`);
        vscode.window.showInformationMessage(i18n.t('service.reAuthSuccess', { email }));

        this._onAccountsChanged.fire();

        // 6. Silently refresh balances in the background
        this.refreshBalancesWorkflow(false).catch(() => {});
      });
    } catch (error) {
      Logger.getInstance().error(`Re-authentication failed for ${email}`, error);
      vscode.window.showErrorMessage(i18n.t('service.reAuthFailed', { email, error: error instanceof Error ? error.message : String(error) }));
    } finally {
      this._isAuthorizing = false;
    }
  }

  /**
   * Workflow: Remove account
   * Prompts for confirmation and wipes data.
   */
  async removeAccountWorkflow(email: string): Promise<void> {
    const i18n = I18nService.getInstance();
    const actionYes = i18n.t('common.delete');
    
    const choice = await vscode.window.showWarningMessage(
      i18n.t('accounts.confirmDelete') + ` (${email})`,
      { modal: true, detail: i18n.t('accounts.deleteWarning') },
      actionYes
    );

    if (choice === actionYes) {
      await this.accountRepo.removeAccount(email);
      vscode.window.showInformationMessage(i18n.t('service.accountRemoved', { email }));
      
      // We no longer need to check or clear the active account in local DB
      // because it is dynamically read from Antigravity.
      
      this._onAccountsChanged.fire();
    }
  }
}
