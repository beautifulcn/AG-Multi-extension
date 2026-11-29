"use strict";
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StateDbService = void 0;
/** Coordinate a complete account switch across agy's keyring and IDE storage. */
const vscode = __importStar(require("vscode"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
const crypto = __importStar(require("crypto"));
const child_process_1 = require("child_process");
const sql_js_1 = __importDefault(require("sql.js"));
const logger_1 = require("../../core/utils/logger");
const i18n_service_1 = require("../../i18n/i18n.service");
const path_utils_1 = require("../../core/utils/path.utils");
const protobuf_utils_1 = require("../../core/utils/protobuf.utils");
const app_constants_1 = require("../../core/constants/app.constants");
const version_utils_1 = require("../../core/utils/version.utils");
const antigravity_processes_1 = require("./antigravity-processes");
const antigravity_runtime_1 = require("./antigravity-runtime");
const native_token_storage_1 = require("./native-token.storage");
const account_switch_io_1 = require("./account-switch.io");
class StateDbService {
    context;
    switching = false;
    constructor(context) {
        this.context = context;
    }
    get globalStoragePath() { return this.context?.globalStorageUri.fsPath; }
    usesNativeAuth() {
        return fs.existsSync(path.join(vscode.env.appRoot, 'extensions', 'agy'));
    }
    requiresAICodeScope(email) {
        return this.usesNativeAuth() && app_constants_1.PERSONAL_EMAIL_DOMAINS.some(domain => email.toLowerCase().endsWith(domain));
    }
    getSwitchPaths() {
        const directory = path.join(path.dirname(path_utils_1.PathUtils.getVscdbPath(this.globalStoragePath)), app_constants_1.NATIVE_AUTH.SWITCH_DIRECTORY);
        return { directory, resultPath: path.join(directory, 'result.json'), lockPath: path.join(directory, 'switch.lock') };
    }
    async injectAccountState(account, tokens, deviceProfile, requireConfirmation = true) {
        const i18n = i18n_service_1.I18nService.getInstance();
        if (this.switching) {
            vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress'));
            return 'cancelled';
        }
        this.switching = true;
        let locked = false;
        let payloadPath;
        let operationId;
        const locations = this.getSwitchPaths();
        try {
            const version = (0, version_utils_1.getAntigravityVersion)();
            if (version && !(0, version_utils_1.isVersionSupported)(version)) {
                vscode.window.showErrorMessage(i18n.t('stateDb.outdatedAntigravity', { minVersion: version_utils_1.MIN_SUPPORTED_VERSION }), { modal: true });
                return 'error';
            }
            const dbPaths = [...new Set([path_utils_1.PathUtils.getVscdbPath(this.globalStoragePath), path_utils_1.PathUtils.getProfileVscdbPath(this.globalStoragePath)])];
            if (dbPaths.some(file => !fs.existsSync(file))) {
                vscode.window.showErrorMessage(i18n.t('stateDb.dbNotFound'));
                return 'error';
            }
            if (!tokens.accessToken || !tokens.refreshToken || !Number.isFinite(tokens.expiresAt)) {
                throw new Error('Missing or invalid account tokens.');
            }
            if (this.requiresAICodeScope(account.email) && !tokens.scopes?.includes(app_constants_1.OAUTH.AICODE_SCOPE)) {
                throw new Error(i18n.t('authService.missingPermissions'));
            }
            const executable = this.findAntigravityExe();
            if (!executable) {
                throw new Error('Cannot find the running Antigravity executable.');
            }
            const workerPath = this.context ? path.join(this.context.extensionPath, 'dist', 'inject-worker.js') : path.join(__dirname, 'inject-worker.js');
            if (!fs.existsSync(workerPath)) {
                throw new Error('Account switch worker is missing; reinstall the extension.');
            }
            fs.mkdirSync(locations.directory, { recursive: true, mode: 0o700 });
            if (fs.existsSync(locations.lockPath)) {
                const previous = JSON.parse(fs.readFileSync(locations.lockPath, 'utf8'));
                if ((0, antigravity_runtime_1.isProcessAlive)(previous.pid)) {
                    vscode.window.showWarningMessage(i18n.t('stateDb.switchInProgress'));
                    return 'cancelled';
                }
                fs.unlinkSync(locations.lockPath);
            }
            operationId = crypto.randomUUID();
            fs.writeFileSync(locations.lockPath, JSON.stringify({ operationId, pid: process.pid }), { flag: 'wx', mode: 0o600 });
            locked = true;
            if (requireConfirmation) {
                const yes = i18n.t('switchPrompt.actionYes');
                const choice = await vscode.window.showInformationMessage(i18n.t('switchPrompt.title', { email: account.email }), { modal: true, detail: i18n.t('stateDb.reloadPrompt') }, yes);
                if (choice !== yes) {
                    return 'cancelled';
                }
            }
            // Cancellation or a failed save must leave credentials and device data untouched.
            if (!await vscode.workspace.saveAll(true)) {
                return 'cancelled';
            }
            const isGcpTos = !app_constants_1.PERSONAL_EMAIL_DOMAINS.some(domain => account.email.toLowerCase().endsWith(domain));
            const rows = [
                { key: app_constants_1.STATE_DB_KEYS.OAUTH_TOKEN, value: protobuf_utils_1.ProtobufUtils.createUnifiedOAuthToken(tokens.accessToken, tokens.refreshToken, tokens.expiresAt, isGcpTos, undefined, account.email, account.projectId) },
                { key: app_constants_1.STATE_DB_KEYS.USER_STATUS, value: protobuf_utils_1.ProtobufUtils.createUnifiedStateEntry('userStatusSentinelKey', protobuf_utils_1.ProtobufUtils.createUserStatusPayload(account.email, account.name, account.avatarUrl)) },
                { key: app_constants_1.STATE_DB_KEYS.ONBOARDING, value: 'true' },
                { key: app_constants_1.STATE_DB_KEYS.LEGACY, value: null },
                { key: app_constants_1.STATE_DB_KEYS.AUTH_STATUS, value: null },
                { key: app_constants_1.STATE_DB_KEYS.PROFILE_URL, value: account.avatarUrl ?? null },
                { key: app_constants_1.STATE_DB_KEYS.ENTERPRISE_PREFS, value: account.projectId ? protobuf_utils_1.ProtobufUtils.createUnifiedStateEntry('enterpriseGcpProjectId', protobuf_utils_1.ProtobufUtils.createStringValuePayload(account.projectId)) : null },
            ];
            const modernStoragePatch = {
                [app_constants_1.STATE_DB_KEYS.ONBOARDING_JETSKI_USERNAME]: account.email,
                [app_constants_1.STATE_DB_KEYS.ONBOARDING_JETSKI_GCP_TOS]: String(isGcpTos),
                [app_constants_1.STATE_DB_KEYS.ONBOARDING_JETSKI_STRATEGY]: isGcpTos ? 'gcp' : 'google',
                [app_constants_1.STATE_DB_KEYS.ONBOARDING_AGY_USERNAME]: account.email,
                [app_constants_1.STATE_DB_KEYS.ONBOARDING_AGY_GCP_TOS]: String(isGcpTos),
            };
            rows.push(...Object.entries(modernStoragePatch).map(([key, value]) => ({ key, value })));
            let storageJsonPatch;
            if (deviceProfile) {
                const now = new Date().toUTCString();
                rows.push({ key: app_constants_1.STATE_DB_KEYS.TELEMETRY_SERVICE_MACHINE_ID, value: deviceProfile.macMachineId }, { key: app_constants_1.STATE_DB_KEYS.STORAGE_SERVICE_MACHINE_ID, value: deviceProfile.devDeviceId }, { key: app_constants_1.STATE_DB_KEYS.TELEMETRY_FIRST_SESSION_DATE, value: deviceProfile.firstSessionDate }, { key: app_constants_1.STATE_DB_KEYS.TELEMETRY_CURRENT_SESSION_DATE, value: now }, { key: app_constants_1.STATE_DB_KEYS.TELEMETRY_LAST_SESSION_DATE, value: now });
                storageJsonPatch = { [app_constants_1.STORAGE_JSON_KEYS.MACHINE_ID]: deviceProfile.machineId,
                    [app_constants_1.STORAGE_JSON_KEYS.MAC_MACHINE_ID]: deviceProfile.macMachineId,
                    [app_constants_1.STORAGE_JSON_KEYS.DEV_DEVICE_ID]: deviceProfile.devDeviceId,
                    [app_constants_1.STORAGE_JSON_KEYS.SQM_ID]: deviceProfile.sqmId,
                    [app_constants_1.STORAGE_JSON_KEYS.SERVICE_MACHINE_ID]: deviceProfile.devDeviceId };
            }
            const dataPath = path_utils_1.PathUtils.getAntigravityDataPath(this.globalStoragePath);
            const relaunchArgs = ['--user-data-dir', dataPath];
            if (vscode.workspace.workspaceFile?.scheme === 'file') {
                relaunchArgs.push(vscode.workspace.workspaceFile.fsPath);
            }
            else if (vscode.workspace.workspaceFolders) {
                relaunchArgs.push(...vscode.workspace.workspaceFolders.filter(folder => folder.uri.scheme === 'file').map(folder => folder.uri.fsPath));
            }
            const payload = { version: 1, operationId, email: account.email, tokens, isGcpTos, dbPaths, rows, modernStoragePatch,
                nativeAuth: this.usesNativeAuth(), nativeTokenFile: path.join(os.homedir(), '.gemini', app_constants_1.NATIVE_AUTH.FALLBACK_FILE),
                storageJsonPath: path_utils_1.PathUtils.getStorageJsonPath(this.globalStoragePath), storageJsonPatch, executable, relaunchArgs,
                resultPath: locations.resultPath, lockPath: locations.lockPath, processIds: (0, antigravity_processes_1.captureAntigravityProcesses)(executable) };
            const staged = (0, account_switch_io_1.encryptPayload)(payload);
            payloadPath = path.join(locations.directory, `${operationId}.enc`);
            fs.writeFileSync(payloadPath, staged.encrypted, { flag: 'wx', mode: 0o600 });
            await (0, account_switch_io_1.writeSwitchResult)(payload, 'preparing');
            const child = (0, child_process_1.spawn)(process.execPath, [workerPath, payloadPath], { detached: true, stdio: ['ignore', 'ignore', 'ignore', 'ipc'],
                windowsHide: true, cwd: path.dirname(workerPath), env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' } });
            await new Promise((resolve, reject) => {
                const timeout = setTimeout(() => { child.kill(); reject(new Error('Account switch worker did not become ready.')); }, 20000);
                child.once('error', () => { clearTimeout(timeout); reject(new Error('Account switch worker could not start.')); });
                child.once('exit', () => { clearTimeout(timeout); reject(new Error('Account switch worker exited during preparation.')); });
                child.once('message', (message) => {
                    clearTimeout(timeout);
                    if (message.type === 'ready') {
                        resolve();
                    }
                    else {
                        reject(new Error(message.error ?? 'Account switch worker initialization failed.'));
                    }
                });
                child.send({ type: 'prepare', key: staged.key.toString('base64') });
            });
            staged.key.fill(0);
            fs.writeFileSync(locations.lockPath, JSON.stringify({ operationId, pid: child.pid }), { mode: 0o600 });
            await new Promise((resolve, reject) => child.send({ type: 'begin' }, error => error ? reject(new Error('Could not start account switch.')) : resolve()));
            child.disconnect();
            child.unref();
            locked = false; // The worker now owns cleanup of the lock and staged payload.
            payloadPath = undefined;
            logger_1.Logger.getInstance().info(`Account switch scheduled (${operationId}); success awaits runtime verification.`);
            vscode.window.showInformationMessage(i18n.t('stateDb.switchScheduled', { email: account.email }));
            await vscode.commands.executeCommand('workbench.action.quit');
            return 'scheduled';
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Account switch failed.';
            logger_1.Logger.getInstance().error('Could not schedule account switch', error);
            vscode.window.showErrorMessage(i18n.t('stateDb.injectionFailed', { error: message }));
            if (operationId && locked) {
                await (0, account_switch_io_1.writeSwitchResult)({ operationId, email: account.email, resultPath: locations.resultPath }, 'failed', { error: message });
            }
            return 'error';
        }
        finally {
            this.switching = false;
            if (locked && fs.existsSync(locations.lockPath)) {
                fs.unlinkSync(locations.lockPath);
            }
            if (payloadPath && fs.existsSync(payloadPath)) {
                fs.unlinkSync(payloadPath);
            }
        }
    }
    /** Only the live backend can establish the active account on Antigravity 2.x. */
    async readCurrentAntigravityEmail() {
        if (this.usesNativeAuth()) {
            const identity = await (0, antigravity_runtime_1.readRuntimeIdentity)();
            return identity?.status ? null : identity?.email ?? null;
        }
        return this.readCurrentEmailFromDb();
    }
    async readCurrentEmailFromDb() {
        const file = path_utils_1.PathUtils.getVscdbPath(this.globalStoragePath);
        if (!fs.existsSync(file)) {
            return null;
        }
        const SQL = await (0, sql_js_1.default)();
        const db = new SQL.Database(fs.readFileSync(file));
        try {
            const statement = db.prepare('SELECT value FROM ItemTable WHERE key = ?');
            try {
                statement.bind([app_constants_1.STATE_DB_KEYS.USER_STATUS]);
                return statement.step() ? protobuf_utils_1.ProtobufUtils.extractUserStatusEmail(String(statement.get()[0])) : null;
            }
            finally {
                statement.free();
            }
        }
        finally {
            db.close();
        }
    }
    /** Resume the result of a detached worker after a real application restart. */
    async verifyPendingSwitch(options = {}) {
        const { resultPath } = this.getSwitchPaths();
        if (!fs.existsSync(resultPath)) {
            return false;
        }
        let result = JSON.parse(fs.readFileSync(resultPath, 'utf8'));
        const reportedKey = 'antigravity.switch.lastReportedOperation';
        if (this.context?.globalState.get(reportedKey) === result.operationId) {
            return false;
        }
        const started = Date.now();
        let matchingSince;
        let actualEmail = null;
        while (result.phase !== 'verified' && result.phase !== 'failed' && Date.now() - started < (options.timeoutMs ?? 60000)) {
            const current = JSON.parse(fs.readFileSync(resultPath, 'utf8'));
            if (current.operationId !== result.operationId) {
                return false;
            }
            result = current;
            if (result.phase === 'awaitingVerification') {
                try {
                    const identity = this.usesNativeAuth() ? await (0, antigravity_runtime_1.readRuntimeIdentity)() : undefined;
                    actualEmail = this.usesNativeAuth() ? identity?.email ?? null : await this.readCurrentEmailFromDb();
                    if (identity?.status) {
                        result.phase = 'failed';
                        result.error = i18n_service_1.I18nService.getInstance().t(identity.status === 'verificationRequired'
                            ? 'service.accountVerificationRequired' : 'service.accountNotEligible', { email: result.email, reason: identity.error ?? '' });
                        await (0, account_switch_io_1.writeSwitchResult)({ ...result, resultPath }, 'failed', { actualEmail: actualEmail ?? undefined,
                            error: result.error, reasonCode: identity.status === 'verificationRequired' ? 'VALIDATION_REQUIRED' : 'INELIGIBLE_ACCOUNT' });
                        break;
                    }
                    const dbEmail = await this.readCurrentEmailFromDb();
                    const native = this.usesNativeAuth() ? await new native_token_storage_1.NativeTokenStorage().read() : undefined;
                    const stored = native ? JSON.parse(native) : undefined;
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
                        await (0, account_switch_io_1.writeSwitchResult)({ ...result, resultPath }, 'verified', { actualEmail });
                        result.phase = 'verified';
                        result.actualEmail = actualEmail;
                        break;
                    }
                    matchingSince = undefined;
                    if (stored?.aicode_scope_sign_out_attempted_at && !stored.token) {
                        result.error = i18n_service_1.I18nService.getInstance().t('stateDb.permissionsSignOut');
                        result.phase = 'failed';
                        await (0, account_switch_io_1.writeSwitchResult)({ ...result, resultPath }, 'failed', { actualEmail: actualEmail ?? undefined, error: result.error });
                        break;
                    }
                }
                catch {
                    matchingSince = undefined; /* authentication can still be initializing */
                }
            }
            else if (!result.workerPid || !(0, antigravity_runtime_1.isProcessAlive)(result.workerPid)) {
                // A live process, rather than a status file alone, proves an ongoing wait.
                await (0, account_switch_io_1.writeSwitchResult)({ ...result, resultPath }, 'failed', { error: 'Account switch worker stopped before completing the switch.' });
                result.phase = 'failed';
                result.error = 'Account switch worker stopped before completing the switch.';
                break;
            }
            await new Promise(resolve => setTimeout(resolve, options.pollIntervalMs ?? 1000));
        }
        if (result.phase !== 'verified' && result.phase !== 'failed') {
            if (result.phase !== 'awaitingVerification' && result.workerPid && (0, antigravity_runtime_1.isProcessAlive)(result.workerPid)) {
                return false;
            }
            result.phase = 'failed';
            result.error = 'Antigravity did not confirm the requested account after restart.';
            await (0, account_switch_io_1.writeSwitchResult)({ ...result, resultPath }, 'failed', { actualEmail: actualEmail ?? undefined, error: result.error });
        }
        const i18n = i18n_service_1.I18nService.getInstance();
        if (result.phase === 'verified') {
            vscode.window.showInformationMessage(i18n.t('stateDb.switchVerified', { email: result.email }));
        }
        else {
            vscode.window.showErrorMessage(i18n.t('stateDb.switchVerificationFailed', { email: result.email, actual: actualEmail ?? result.actualEmail ?? i18n.t('statusBar.noAccount'), error: result.error ?? '' }));
        }
        await this.context?.globalState.update(reportedKey, result.operationId);
        return result.phase === 'verified';
    }
    findAntigravityExe() {
        const root = path.resolve(vscode.env.appRoot, '..', '..');
        const candidates = process.platform === 'win32' ? ['Antigravity IDE.exe', 'Antigravity.exe'].map(name => path.join(root, name))
            : process.platform === 'darwin' ? ['Electron', 'Antigravity', 'Antigravity IDE'].map(name => path.join(root, 'MacOS', name))
                : ['antigravity-ide', 'antigravity', 'Antigravity'].map(name => path.join(root, name));
        if (/antigravity/i.test(path.basename(process.execPath))) {
            candidates.push(process.execPath);
        }
        return candidates.find(candidate => fs.existsSync(candidate));
    }
}
exports.StateDbService = StateDbService;
//# sourceMappingURL=state-db.service.js.map