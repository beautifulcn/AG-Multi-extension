/** Coordinate a complete account switch across agy's keyring and IDE storage. */
import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import * as crypto from 'crypto';
import { spawn } from 'child_process';
import initSqlJs from 'sql.js';
import { Logger } from '../../core/utils/logger';
import { I18nService } from '../../i18n/i18n.service';
import { PathUtils } from '../../core/utils/path.utils';
import { ProtobufUtils } from '../../core/utils/protobuf.utils';
import type { Account, AccountTokens } from '../../core/domain/models/account.model';
import type { DeviceProfile } from '../../core/domain/models/device-profile.model';
import { NATIVE_AUTH, OAUTH, STATE_DB_KEYS, STORAGE_JSON_KEYS, PERSONAL_EMAIL_DOMAINS } from '../../core/constants/app.constants';
import { getAntigravityVersion, isVersionSupported, MIN_SUPPORTED_VERSION } from '../../core/utils/version.utils';
import { captureAntigravityProcesses } from './antigravity-processes';
import { isProcessAlive, readRuntimeIdentity } from './antigravity-runtime';
import { NativeTokenStorage } from './native-token.storage';
import { encryptPayload, writeSwitchResult } from './account-switch.io';
import type { SwitchPayload, SwitchResult } from './account-switch.types';

export type SwitchStartResult = 'scheduled' | 'cancelled' | 'error' | 'authorizationRequired' | 'eligibilityRequired';

export class StateDbService {
  private switching = false;

  constructor(private readonly context?: vscode.ExtensionContext) {}

  private get globalStoragePath(): string | undefined { return this.context?.globalStorageUri.fsPath; }

  private usesNativeAuth(): boolean {
    return fs.existsSync(path.join(vscode.env.appRoot, 'extensions', 'agy'));
  }

  requiresAICodeScope(email: string): boolean {
    return this.usesNativeAuth() && PERSONAL_EMAIL_DOMAINS.some(domain => email.toLowerCase().endsWith(domain));
  }

  private getSwitchPaths(): { resultPath: string; lockPath: string; directory: string } {
    const directory = path.join(path.dirname(PathUtils.getVscdbPath(this.globalStoragePath)), NATIVE_AUTH.SWITCH_DIRECTORY);
    return { directory, resultPath: path.join(directory, 'result.json'), lockPath: path.join(directory, 'switch.lock') };
  }

  async injectAccountState(account: Account, tokens: AccountTokens, deviceProfile?: DeviceProfile | null, requireConfirmation = true): Promise<SwitchStartResult> {
    const i18n = I18nService.getInstance();
    if (this.switching) { vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress')); return 'cancelled'; }
    this.switching = true;
    let locked = false;
    let payloadPath: string | undefined;
    let operationId: string | undefined;
    const locations = this.getSwitchPaths();
    try {
      const version = getAntigravityVersion();
      if (version && !isVersionSupported(version)) {
        vscode.window.showErrorMessage(i18n.t('stateDb.outdatedAntigravity', { minVersion: MIN_SUPPORTED_VERSION }), { modal: true });
        return 'error';
      }
      const dbPaths = [...new Set([PathUtils.getVscdbPath(this.globalStoragePath), PathUtils.getProfileVscdbPath(this.globalStoragePath)])];
      if (dbPaths.some(file => !fs.existsSync(file))) { vscode.window.showErrorMessage(i18n.t('stateDb.dbNotFound')); return 'error'; }
      if (!tokens.accessToken || !tokens.refreshToken || !Number.isFinite(tokens.expiresAt)) {throw new Error('Missing or invalid account tokens.');}
      if (this.requiresAICodeScope(account.email) && !tokens.scopes?.includes(OAUTH.AICODE_SCOPE)) {
        throw new Error(i18n.t('authService.missingPermissions'));
      }
      const executable = this.findAntigravityExe();
      if (!executable) {throw new Error('Cannot find the running Antigravity executable.');}
      const workerPath = this.context ? path.join(this.context.extensionPath, 'dist', 'inject-worker.js') : path.join(__dirname, 'inject-worker.js');
      if (!fs.existsSync(workerPath)) {throw new Error('Account switch worker is missing; reinstall the extension.');}
      fs.mkdirSync(locations.directory, { recursive: true, mode: 0o700 });
      if (fs.existsSync(locations.lockPath)) {
        const previous = JSON.parse(fs.readFileSync(locations.lockPath, 'utf8')) as { pid: number };
        if (isProcessAlive(previous.pid)) { vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress')); return 'cancelled'; }
        fs.unlinkSync(locations.lockPath);
      }
      operationId = crypto.randomUUID();
      fs.writeFileSync(locations.lockPath, JSON.stringify({ operationId, pid: process.pid }), { flag: 'wx', mode: 0o600 });
      locked = true;
      if (requireConfirmation) {
        const yes = i18n.t('switchPrompt.actionYes');
        const choice = await vscode.window.showInformationMessage(i18n.t('switchPrompt.title', { email: account.email }), { modal: true, detail: i18n.t('stateDb.reloadPrompt') }, yes);
        if (choice !== yes) {return 'cancelled';}
      }
      // Cancellation or a failed save must leave credentials and device data untouched.
      if (!await vscode.workspace.saveAll(true)) {return 'cancelled';}
      const isGcpTos = !PERSONAL_EMAIL_DOMAINS.some(domain => account.email.toLowerCase().endsWith(domain));
      const rows: SwitchPayload['rows'] = [
        { key: STATE_DB_KEYS.OAUTH_TOKEN, value: ProtobufUtils.createUnifiedOAuthToken(tokens.accessToken, tokens.refreshToken, tokens.expiresAt, isGcpTos, undefined, account.email, account.projectId) },
        { key: STATE_DB_KEYS.USER_STATUS, value: ProtobufUtils.createUnifiedStateEntry('userStatusSentinelKey', ProtobufUtils.createUserStatusPayload(account.email, account.name, account.avatarUrl)) },
        { key: STATE_DB_KEYS.ONBOARDING, value: 'true' },
        { key: STATE_DB_KEYS.LEGACY, value: null },
        { key: STATE_DB_KEYS.AUTH_STATUS, value: null },
        { key: STATE_DB_KEYS.PROFILE_URL, value: account.avatarUrl ?? null },
        { key: STATE_DB_KEYS.ENTERPRISE_PREFS, value: account.projectId ? ProtobufUtils.createUnifiedStateEntry('enterpriseGcpProjectId', ProtobufUtils.createStringValuePayload(account.projectId)) : null },
      ];
      const modernStoragePatch: Record<string, string> = {
        [STATE_DB_KEYS.ONBOARDING_JETSKI_USERNAME]: account.email,
        [STATE_DB_KEYS.ONBOARDING_JETSKI_GCP_TOS]: String(isGcpTos),
        [STATE_DB_KEYS.ONBOARDING_JETSKI_STRATEGY]: isGcpTos ? 'gcp' : 'google',
        [STATE_DB_KEYS.ONBOARDING_AGY_USERNAME]: account.email,
        [STATE_DB_KEYS.ONBOARDING_AGY_GCP_TOS]: String(isGcpTos),
      };
      rows.push(...Object.entries(modernStoragePatch).map(([key, value]) => ({ key, value })));
      let storageJsonPatch: Record<string, string> | undefined;
      if (deviceProfile) {
        const now = new Date().toUTCString();
        rows.push(
          { key: STATE_DB_KEYS.TELEMETRY_SERVICE_MACHINE_ID, value: deviceProfile.macMachineId },
          { key: STATE_DB_KEYS.STORAGE_SERVICE_MACHINE_ID, value: deviceProfile.devDeviceId },
          { key: STATE_DB_KEYS.TELEMETRY_FIRST_SESSION_DATE, value: deviceProfile.firstSessionDate },
          { key: STATE_DB_KEYS.TELEMETRY_CURRENT_SESSION_DATE, value: now },
          { key: STATE_DB_KEYS.TELEMETRY_LAST_SESSION_DATE, value: now },
        );
        storageJsonPatch = { [STORAGE_JSON_KEYS.MACHINE_ID]: deviceProfile.machineId,
          [STORAGE_JSON_KEYS.MAC_MACHINE_ID]: deviceProfile.macMachineId,
          [STORAGE_JSON_KEYS.DEV_DEVICE_ID]: deviceProfile.devDeviceId,
          [STORAGE_JSON_KEYS.SQM_ID]: deviceProfile.sqmId,
          [STORAGE_JSON_KEYS.SERVICE_MACHINE_ID]: deviceProfile.devDeviceId };
      }
      const dataPath = PathUtils.getAntigravityDataPath(this.globalStoragePath);
      const relaunchArgs = ['--user-data-dir', dataPath];
      if (vscode.workspace.workspaceFile?.scheme === 'file') {relaunchArgs.push(vscode.workspace.workspaceFile.fsPath);}
      else if (vscode.workspace.workspaceFolders) {relaunchArgs.push(...vscode.workspace.workspaceFolders.filter(folder => folder.uri.scheme === 'file').map(folder => folder.uri.fsPath));}
      const payload: SwitchPayload = { version: 1, operationId, email: account.email, tokens, isGcpTos, dbPaths, rows, modernStoragePatch,
        nativeAuth: this.usesNativeAuth(), nativeTokenFile: path.join(os.homedir(), '.gemini', NATIVE_AUTH.FALLBACK_FILE),
        storageJsonPath: PathUtils.getStorageJsonPath(this.globalStoragePath), storageJsonPatch, executable, relaunchArgs,
        resultPath: locations.resultPath, lockPath: locations.lockPath, processIds: captureAntigravityProcesses(executable) };
      const staged = encryptPayload(payload);
      payloadPath = path.join(locations.directory, `${operationId}.enc`);
      fs.writeFileSync(payloadPath, staged.encrypted, { flag: 'wx', mode: 0o600 });
      await writeSwitchResult(payload, 'preparing');
      const child = spawn(process.execPath, [workerPath, payloadPath], { detached: true, stdio: ['ignore', 'ignore', 'ignore', 'ipc'],
        windowsHide: true, cwd: path.dirname(workerPath), env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' } });
      await new Promise<void>((resolve, reject) => {
        const timeout = setTimeout(() => { child.kill(); reject(new Error('Account switch worker did not become ready.')); }, 20000);
        child.once('error', () => { clearTimeout(timeout); reject(new Error('Account switch worker could not start.')); });
        child.once('exit', () => { clearTimeout(timeout); reject(new Error('Account switch worker exited during preparation.')); });
        child.once('message', (message: { type?: string; error?: string }) => {
          clearTimeout(timeout);
          if (message.type === 'ready') {resolve();} else {reject(new Error(message.error ?? 'Account switch worker initialization failed.'));}
        });
        child.send({ type: 'prepare', key: staged.key.toString('base64') });
      });
      staged.key.fill(0);
      fs.writeFileSync(locations.lockPath, JSON.stringify({ operationId, pid: child.pid }), { mode: 0o600 });
      await new Promise<void>((resolve, reject) => child.send({ type: 'begin' }, error => error ? reject(new Error('Could not start account switch.')) : resolve()));
      child.disconnect();
      child.unref();
      locked = false; // The worker now owns cleanup of the lock and staged payload.
      payloadPath = undefined;
      Logger.getInstance().info(`Account switch scheduled (${operationId}); success awaits runtime verification.`);
      vscode.window.showInformationMessage(i18n.t('stateDb.switchScheduled', { email: account.email }));
      await vscode.commands.executeCommand('workbench.action.quit');
      return 'scheduled';
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Account switch failed.';
      Logger.getInstance().error('Could not schedule account switch', error);
      vscode.window.showErrorMessage(i18n.t('stateDb.injectionFailed', { error: message }));
      if (operationId && locked) {await writeSwitchResult({ operationId, email: account.email, resultPath: locations.resultPath }, 'failed', { error: message });}
      return 'error';
    } finally {
      this.switching = false;
      if (locked && fs.existsSync(locations.lockPath)) {fs.unlinkSync(locations.lockPath);}
      if (payloadPath && fs.existsSync(payloadPath)) {fs.unlinkSync(payloadPath);}
    }
  }

  /** Only the live backend can establish the active account on Antigravity 2.x. */
  async readCurrentAntigravityEmail(): Promise<string | null> {
    if (this.usesNativeAuth()) {
      const identity = await readRuntimeIdentity();
      return identity?.status ? null : identity?.email ?? null;
    }
    return this.readCurrentEmailFromDb();
  }

  async readCurrentEmailFromDb(): Promise<string | null> {
    const file = PathUtils.getVscdbPath(this.globalStoragePath);
    if (!fs.existsSync(file)) {return null;}
    const SQL = await initSqlJs();
    const db = new SQL.Database(fs.readFileSync(file));
    try {
      const statement = db.prepare('SELECT value FROM ItemTable WHERE key = ?');
      try {
        statement.bind([STATE_DB_KEYS.USER_STATUS]);
        return statement.step() ? ProtobufUtils.extractUserStatusEmail(String(statement.get()[0])) : null;
      } finally { statement.free(); }
    } finally { db.close(); }
  }

  /** Resume the result of a detached worker after a real application restart. */
  async verifyPendingSwitch(options: { timeoutMs?: number; pollIntervalMs?: number; stabilityMs?: number } = {}): Promise<boolean> {
    const { resultPath } = this.getSwitchPaths();
    if (!fs.existsSync(resultPath)) {return false;}
    let result = JSON.parse(fs.readFileSync(resultPath, 'utf8')) as SwitchResult;
    const reportedKey = 'antigravity.switch.lastReportedOperation';
    if (this.context?.globalState.get<string>(reportedKey) === result.operationId) {return false;}
    const started = Date.now();
    let matchingSince: number | undefined;
    let actualEmail: string | null = null;
    while (result.phase !== 'verified' && result.phase !== 'failed' && Date.now() - started < (options.timeoutMs ?? 60000)) {
      const current = JSON.parse(fs.readFileSync(resultPath, 'utf8')) as SwitchResult;
      if (current.operationId !== result.operationId) {return false;}
      result = current;
      if (result.phase === 'awaitingVerification') {
        try {
          const identity = this.usesNativeAuth() ? await readRuntimeIdentity() : undefined;
          actualEmail = this.usesNativeAuth() ? identity?.email ?? null : await this.readCurrentEmailFromDb();
          if (identity?.status) {
            result.phase = 'failed';
            result.error = I18nService.getInstance().t(identity.status === 'verificationRequired'
              ? 'service.accountVerificationRequired' : 'service.accountNotEligible', { email: result.email, reason: identity.error ?? '' });
            await writeSwitchResult({ ...result, resultPath }, 'failed', { actualEmail: actualEmail ?? undefined,
              error: result.error, reasonCode: identity.status === 'verificationRequired' ? 'VALIDATION_REQUIRED' : 'INELIGIBLE_ACCOUNT' });
            break;
          }
          const dbEmail = await this.readCurrentEmailFromDb();
          const native = this.usesNativeAuth() ? await new NativeTokenStorage().read() : undefined;
          const stored = native ? JSON.parse(native) as { id_token_email?: string; token?: { access_token?: string; refresh_token?: string } | null; aicode_scope_sign_out_attempted_at?: unknown } : undefined;
          const nativeEmail = stored?.id_token_email ?? (this.usesNativeAuth() ? undefined : dbEmail);
          const hasNativeToken = !this.usesNativeAuth() || !!(stored?.token?.access_token && stored.token.refresh_token);
          const expected = result.email.toLowerCase();
          if (actualEmail?.toLowerCase() === expected && dbEmail?.toLowerCase() === expected && nativeEmail?.toLowerCase() === expected && hasNativeToken) {
            // A cached user status can briefly match before the backend signs out.
            // Require the native credential and live identity to remain consistent.
            matchingSince ??= Date.now();
            if (Date.now() - matchingSince < (options.stabilityMs ?? 20000)) {
              await new Promise(resolve => setTimeout(resolve, options.pollIntervalMs ?? 1000));
              continue;
            }
            await writeSwitchResult({ ...result, resultPath }, 'verified', { actualEmail });
            result.phase = 'verified';
            result.actualEmail = actualEmail;
            break;
          }
          matchingSince = undefined;
          if (stored?.aicode_scope_sign_out_attempted_at && !stored.token) {
            result.error = I18nService.getInstance().t('stateDb.permissionsSignOut');
            result.phase = 'failed';
            await writeSwitchResult({ ...result, resultPath }, 'failed', { actualEmail: actualEmail ?? undefined, error: result.error });
            break;
          }
        } catch { matchingSince = undefined; /* authentication can still be initializing */ }
      } else if (!result.workerPid || !isProcessAlive(result.workerPid)) {
        // A live process, rather than a status file alone, proves an ongoing wait.
        await writeSwitchResult({ ...result, resultPath }, 'failed', { error: 'Account switch worker stopped before completing the switch.' });
        result.phase = 'failed';
        result.error = 'Account switch worker stopped before completing the switch.';
        break;
      }
      await new Promise(resolve => setTimeout(resolve, options.pollIntervalMs ?? 1000));
    }
    if (result.phase !== 'verified' && result.phase !== 'failed') {
      if (result.phase !== 'awaitingVerification' && result.workerPid && isProcessAlive(result.workerPid)) {return false;}
      result.phase = 'failed';
      result.error = 'Antigravity did not confirm the requested account after restart.';
      await writeSwitchResult({ ...result, resultPath }, 'failed', { actualEmail: actualEmail ?? undefined, error: result.error });
    }
    const i18n = I18nService.getInstance();
    if (result.phase === 'verified') {vscode.window.showInformationMessage(i18n.t('stateDb.switchVerified', { email: result.email }));}
    else {vscode.window.showErrorMessage(i18n.t('stateDb.switchVerificationFailed', { email: result.email, actual: actualEmail ?? result.actualEmail ?? i18n.t('statusBar.noAccount'), error: result.error ?? '' }));}
    await this.context?.globalState.update(reportedKey, result.operationId);
    return result.phase === 'verified';
  }

  private findAntigravityExe(): string | undefined {
    const root = path.resolve(vscode.env.appRoot, '..', '..');
    const candidates = process.platform === 'win32' ? ['Antigravity IDE.exe', 'Antigravity.exe'].map(name => path.join(root, name))
      : process.platform === 'darwin' ? ['Electron', 'Antigravity', 'Antigravity IDE'].map(name => path.join(root, 'MacOS', name))
      : ['antigravity-ide', 'antigravity', 'Antigravity'].map(name => path.join(root, name));
    if (/antigravity/i.test(path.basename(process.execPath))) {candidates.push(process.execPath);}
    return candidates.find(candidate => fs.existsSync(candidate));
  }
}
