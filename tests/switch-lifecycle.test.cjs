const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { fixture, KEYS } = require('./switch-fixture.cjs');
const { PathUtils } = require('../dist/core/utils/path.utils.js');
const runtime = require('../dist/infrastructure/storage/antigravity-runtime.js');
const { NativeTokenStorage } = require('../dist/infrastructure/storage/native-token.storage.js');
const { OAUTH } = require('../dist/core/constants/app.constants.js');

const messages = [];
let quitCalls = 0;
const executedCommands = [];
const browserUrls = [];
const vscode = {
  env: { appRoot: '', language: 'zh-CN', openExternal: async url => { browserUrls.push(url); return true; } },
  Uri: { parse: url => url },
  window: {
    createOutputChannel: () => ({ appendLine() {} }),
    showErrorMessage: async message => { messages.push({ kind: 'error', message }); },
    showWarningMessage: async message => { messages.push({ kind: 'warning', message }); },
    showInformationMessage: async (message, options, action) => { messages.push({ kind: 'info', message, modal: !!options?.modal }); return action; },
    withProgress: async (_options, task) => task({ report() {} }),
  },
  ProgressLocation: { Notification: 15 },
  workspace: { saveAll: async () => false, getConfiguration: () => ({ get: (_key, value) => value }) },
  commands: { executeCommand: async command => { executedCommands.push(command); if (command === 'workbench.action.quit') quitCalls++; } },
  EventEmitter: class { event = () => ({ dispose() {} }); fire() {} },
};
const originalLoad = Module._load;
Module._load = function(request, parent, isMain) { return request === 'vscode' ? vscode : originalLoad.call(this, request, parent, isMain); };
const { StateDbService } = require('../dist/infrastructure/storage/state-db.service.js');
const { AccountService } = require('../dist/features/accounts/account.service.js');
const { OAuthRefreshError } = require('../dist/infrastructure/auth/auth.service.js');
Module._load = originalLoad;

async function setup(t, native = false) {
  const f = await fixture(t);
  const root = path.join(f.directory, 'installation');
  vscode.env.appRoot = path.join(root, 'resources', 'app');
  fs.mkdirSync(vscode.env.appRoot, { recursive: true });
  if (native) fs.mkdirSync(path.join(vscode.env.appRoot, 'extensions', 'agy'), { recursive: true });
  const executable = process.platform === 'win32' ? 'Antigravity IDE.exe' : process.platform === 'darwin' ? 'MacOS/Electron' : 'antigravity';
  fs.mkdirSync(path.dirname(path.join(root, executable)), { recursive: true });
  fs.writeFileSync(path.join(root, executable), 'placeholder');
  const globalDirectory = path.join(f.directory, 'user-data', 'User', 'globalStorage');
  fs.mkdirSync(globalDirectory, { recursive: true });
  const dbFile = path.join(globalDirectory, 'state.vscdb');
  fs.copyFileSync(f.dbFile, dbFile);
  const extensionPath = path.join(f.directory, 'extension');
  fs.mkdirSync(path.join(extensionPath, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(extensionPath, 'dist', 'inject-worker.js'), 'process.exit(1);');
  const globalState = new Map();
  const context = { extensionPath, globalStorageUri: { fsPath: path.join(globalDirectory, 'freestar.ag-multi') },
    globalState: { get: key => globalState.get(key), update: async (key, value) => globalState.set(key, value) } };
  const service = new StateDbService(context);
  const resultPath = path.join(globalDirectory, 'ag-multi-account-switch', 'result.json');
  messages.length = 0; quitCalls = 0; executedCommands.length = 0;
  vscode.workspace.saveAll = async () => false;
  return { ...f, context, service, dbFile, resultPath };
}

test('custom user-data directories and named profiles resolve to the actual application database', () => {
  const root = path.resolve('portable-user-data');
  const global = path.join(root, 'User', 'profiles', 'profile-one', 'globalStorage', 'freestar.ag-multi');
  assert.equal(PathUtils.getAntigravityDataPath(global), root);
  assert.equal(PathUtils.getVscdbPath(global), path.join(root, 'User', 'globalStorage', 'state.vscdb'));
  assert.equal(PathUtils.getProfileVscdbPath(global), path.join(root, 'User', 'profiles', 'profile-one', 'globalStorage', 'state.vscdb'));
});

test('cancelled save does not modify account stores, start a worker, or quit the IDE', async t => {
  const f = await setup(t);
  const before = fs.readFileSync(f.dbFile);
  const account = { email: f.payload.email, name: 'Target' };
  assert.equal(await f.service.injectAccountState(account, f.payload.tokens, undefined, false), 'cancelled');
  assert.deepEqual(fs.readFileSync(f.dbFile), before);
  assert.equal(quitCalls, 0);
  assert.equal(fs.existsSync(f.resultPath), false);
});

test('a worker that exits before readiness prevents quitting and reports an error', async t => {
  const f = await setup(t);
  const before = fs.readFileSync(f.dbFile);
  vscode.workspace.saveAll = async () => true;
  const account = { email: f.payload.email, name: 'Target' };
  assert.equal(await f.service.injectAccountState(account, f.payload.tokens, undefined, false), 'error');
  assert.equal(quitCalls, 0);
  assert.deepEqual(fs.readFileSync(f.dbFile), before);
  assert.equal(JSON.parse(fs.readFileSync(f.resultPath)).phase, 'failed');
  assert.equal(messages.some(m => m.kind === 'info'), false);
  assert.equal(fs.existsSync(path.join(path.dirname(f.resultPath), 'switch.lock')), false);
});

test('a ready packaged worker leads to one confirmation, saves documents and calls the actual quit command', async t => {
  const f = await setup(t);
  fs.copyFileSync(path.resolve(__dirname, '../dist/inject-worker.js'), path.join(f.context.extensionPath, 'dist', 'inject-worker.js'));
  const root = path.resolve(vscode.env.appRoot, '..', '..');
  const executable = process.platform === 'win32' ? 'Antigravity IDE.exe' : process.platform === 'darwin' ? 'MacOS/Electron' : 'antigravity';
  fs.copyFileSync(process.execPath, path.join(root, executable));
  fs.chmodSync(path.join(root, executable), 0o700);
  const previousNodePath = process.env.NODE_PATH;
  process.env.NODE_PATH = path.resolve(__dirname, '../node_modules');
  t.after(() => { if (previousNodePath === undefined) delete process.env.NODE_PATH; else process.env.NODE_PATH = previousNodePath; });
  let saves = 0;
  vscode.workspace.saveAll = async includeUntitled => { assert.equal(includeUntitled, true); saves++; return true; };
  assert.equal(await f.service.injectAccountState({ email: f.payload.email, name: 'Target' }, f.payload.tokens, undefined, true), 'scheduled');
  assert.equal(saves, 1);
  assert.deepEqual(executedCommands, ['workbench.action.quit']);
  assert.equal(messages.filter(message => message.modal).length, 1);
  const deadline = Date.now() + 15000;
  let result;
  while (Date.now() < deadline) {
    result = JSON.parse(fs.readFileSync(f.resultPath));
    if ((result.phase === 'awaitingVerification' || result.phase === 'failed') && !runtime.isProcessAlive(result.workerPid)) break;
    await new Promise(resolve => setTimeout(resolve, 25));
  }
  assert.equal(result.phase, 'awaitingVerification');
  const db = new f.SQL.Database(fs.readFileSync(f.dbFile));
  try { assert.equal(require('../dist/core/utils/protobuf.utils.js').ProtobufUtils.extractUserStatusEmail(String(db.exec('SELECT value FROM ItemTable WHERE key="' + KEYS.USER_STATUS + '"')[0].values[0][0])), f.payload.email); }
  finally { db.close(); }
});

test('an injected database cannot override the account reported by the live backend', async t => {
  const f = await setup(t, true);
  const original = runtime.readRuntimeIdentity;
  runtime.readRuntimeIdentity = async () => ({ email: 'backend@example.com', pid: process.pid });
  t.after(() => { runtime.readRuntimeIdentity = original; });
  assert.equal(await f.service.readCurrentEmailFromDb(), 'old@example.com');
  assert.equal(await f.service.readCurrentAntigravityEmail(), 'backend@example.com');
});

test('a mismatch after restart reports failure without a success notification', async t => {
  const f = await setup(t, true);
  fs.mkdirSync(path.dirname(f.resultPath), { recursive: true });
  fs.writeFileSync(f.resultPath, JSON.stringify({ operationId: 'mismatch', email: 'target@example.com', phase: 'awaitingVerification' }));
  const original = runtime.readRuntimeIdentity;
  runtime.readRuntimeIdentity = async () => ({ email: 'old@example.com', pid: process.pid });
  const originalRead = NativeTokenStorage.prototype.read;
  NativeTokenStorage.prototype.read = async () => JSON.stringify({ id_token_email: 'target@example.com' });
  t.after(() => { runtime.readRuntimeIdentity = original; NativeTokenStorage.prototype.read = originalRead; });
  assert.equal(await f.service.verifyPendingSwitch({ timeoutMs: 10, pollIntervalMs: 1 }), false);
  assert.equal(JSON.parse(fs.readFileSync(f.resultPath)).phase, 'failed');
  assert.equal(messages.some(m => m.kind === 'info'), false);
  assert.equal(messages.filter(m => m.kind === 'error').length, 1);
});

test('success notification requires the live backend, native credential and IDE state to agree', async t => {
  const f = await setup(t, true);
  fs.mkdirSync(path.dirname(f.resultPath), { recursive: true });
  fs.writeFileSync(f.resultPath, JSON.stringify({ operationId: 'confirmed', email: 'old@example.com', phase: 'awaitingVerification' }));
  const original = runtime.readRuntimeIdentity;
  runtime.readRuntimeIdentity = async () => ({ email: 'old@example.com', pid: process.pid });
  const originalRead = NativeTokenStorage.prototype.read;
  NativeTokenStorage.prototype.read = async () => JSON.stringify({ id_token_email: 'old@example.com', token: { access_token: 'test-access', refresh_token: 'test-refresh' } });
  t.after(() => { runtime.readRuntimeIdentity = original; NativeTokenStorage.prototype.read = originalRead; });
  assert.equal(await f.service.verifyPendingSwitch({ stabilityMs: 5, pollIntervalMs: 1 }), true);
  assert.equal(JSON.parse(fs.readFileSync(f.resultPath)).phase, 'verified');
  assert.equal(messages.filter(m => m.kind === 'info').length, 1);
  assert.equal(await f.service.verifyPendingSwitch(), false);
  assert.equal(messages.filter(m => m.kind === 'info').length, 1);
});

test('an unauthenticated backend is not treated as the injected active account', async t => {
  const f = await setup(t, true);
  const original = runtime.readRuntimeIdentity;
  runtime.readRuntimeIdentity = async () => undefined;
  t.after(() => { runtime.readRuntimeIdentity = original; });
  assert.equal(await f.service.readCurrentAntigravityEmail(), null);
});

test('a briefly matching backend followed by permission-triggered sign-out never reports success', async t => {
  const f = await setup(t, true);
  fs.mkdirSync(path.dirname(f.resultPath), { recursive: true });
  fs.writeFileSync(f.resultPath, JSON.stringify({ operationId: 'transient-sign-in', email: 'old@example.com', phase: 'awaitingVerification' }));
  const original = runtime.readRuntimeIdentity;
  const originalRead = NativeTokenStorage.prototype.read;
  let observations = 0;
  runtime.readRuntimeIdentity = async () => ({ email: ++observations === 1 ? 'old@example.com' : null, pid: process.pid });
  NativeTokenStorage.prototype.read = async () => JSON.stringify(observations === 1
    ? { id_token_email: 'old@example.com', token: { access_token: 'test-access', refresh_token: 'test-refresh' } }
    : { token: null, aicode_scope_sign_out_attempted_at: new Date().toISOString() });
  t.after(() => { runtime.readRuntimeIdentity = original; NativeTokenStorage.prototype.read = originalRead; });
  assert.equal(await f.service.verifyPendingSwitch({ timeoutMs: 100, stabilityMs: 20, pollIntervalMs: 1 }), false);
  assert.ok(observations > 1);
  const result = JSON.parse(fs.readFileSync(f.resultPath));
  assert.equal(result.phase, 'failed');
  assert.match(result.error, /permission|权限/);
  assert.equal(messages.some(m => m.kind === 'info'), false);
});

test('native personal-account injection rejects an old or unknown scope grant before shutdown', async t => {
  const f = await setup(t, true);
  const before = fs.readFileSync(f.dbFile);
  assert.equal(await f.service.injectAccountState({ email: 'target@gmail.com', name: 'Target' },
    { ...f.payload.tokens, scopes: undefined }, undefined, false), 'error');
  assert.equal(quitCalls, 0);
  assert.deepEqual(fs.readFileSync(f.dbFile), before);
  assert.equal(fs.existsSync(f.resultPath), false);
});

function scopeWorkflow({ granted = [], initialScopes, loginEmail = 'target@gmail.com', loginScopes = [OAUTH.AICODE_SCOPE], loginError, refreshError,
  eligibility = { status: 'eligible', checkedAt: new Date().toISOString() } } = {}) {
  const account = { email: 'target@gmail.com', name: 'Original', alias: 'Keep alias', balances: { model: 100 }, hasDeviceProfile: true, status: 'active' };
  const device = { firstSessionDate: 'Mon, 01 Jan 2024 00:00:00 GMT', machineId: 'keep-machine' };
  const calls = { login: [], stored: [], injected: [] };
  let saved = { accessToken: 'old-access', refreshToken: 'old-refresh', expiresAt: 1, scopes: initialScopes };
  const repo = {
    getAllAccounts: async () => [account],
    getAccount: async () => account,
    getTokens: async () => ({ ...saved }),
    storeTokens: async (email, tokens) => { calls.stored.push({ email, tokens }); saved = { ...tokens }; },
    storeTokensIfUnchanged: async (email, tokens, previous) => {
      if (saved.accessToken !== previous.accessToken || saved.refreshToken !== previous.refreshToken) return false;
      await repo.storeTokens(email, tokens); return true;
    },
    updateAccount: async (_email, changes) => Object.assign(account, changes),
    getDeviceProfile: async () => device,
  };
  const auth = {
    refreshAccessToken: async refresh => {
      if (refreshError) throw refreshError;
      return { accessToken: 'fresh-access', refreshToken: refresh, expiresIn: 3600, scopes: refresh === 'upgraded-refresh' ? loginScopes : granted };
    },
    fetchUserProfile: async () => ({ email: account.email, name: account.name }),
    login: async hint => {
      calls.login.push(hint);
      if (loginError) throw new Error(loginError);
      return { profile: { email: loginEmail, name: 'Updated', picture: 'new-avatar' },
        tokens: { accessToken: 'upgraded-access', refreshToken: 'upgraded-refresh', expiresIn: 3600, scopes: loginScopes } };
    },
  };
  const state = { requiresAICodeScope: () => true, injectAccountState: async (account, tokens, profile) => {
    calls.injected.push({ account, tokens, profile }); return 'scheduled';
  } };
  const eligibilityService = { check: async () => eligibility };
  const service = new AccountService(auth, {}, repo, state, eligibilityService);
  service.refreshBalancesWorkflow = async () => {};
  return { service, calls, account, device, auth, repo, state, eligibilityService };
}

test('activation of an old grant requests the separate authorization action without opening a browser or restarting', async () => {
  const f = scopeWorkflow();
  assert.equal(await f.service.switchAccountWorkflow(f.account.email, false), 'authorizationRequired');
  assert.deepEqual(f.calls.login, []);
  assert.deepEqual(f.calls.injected, []);
  assert.equal(f.calls.stored[0].tokens.refreshToken, 'old-refresh');
  assert.equal(await f.service.getAccountAuthorizationStatus(f.account.email), 'needsPermissions');
  assert.equal(f.account.alias, 'Keep alias');
  assert.deepEqual(f.account.balances, { model: 100 });
  assert.equal(f.account.status, 'active');
});

test('explicit authorization saves the new grant, and later activation reuses it without another browser login', async () => {
  const f = scopeWorkflow();
  await f.service.reAuthenticateWorkflow(f.account.email);
  assert.deepEqual(f.calls.login, ['target@gmail.com']);
  assert.equal(f.calls.stored[0].tokens.refreshToken, 'upgraded-refresh');
  assert.deepEqual(f.calls.injected, []);
  assert.equal(await f.service.getAccountAuthorizationStatus(f.account.email), 'ready');
  assert.equal(await f.service.switchAccountWorkflow(f.account.email, false), 'scheduled');
  assert.equal(f.calls.login.length, 1);
  assert.equal(f.calls.injected[0].tokens.refreshToken, 'upgraded-refresh');
  assert.deepEqual(f.calls.injected[0].tokens.scopes, [OAUTH.AICODE_SCOPE]);
  assert.equal(f.calls.injected[0].profile, f.device);
  assert.equal(f.account.alias, 'Keep alias');
});

test('a current Google grant switches without opening the browser again', async () => {
  const f = scopeWorkflow({ granted: [OAUTH.AICODE_SCOPE] });
  assert.equal(await f.service.switchAccountWorkflow(f.account.email, false), 'scheduled');
  assert.deepEqual(f.calls.login, []);
  assert.equal(f.calls.injected[0].tokens.accessToken, 'fresh-access');
});

for (const [label, options] of [
  ['declined permissions', { loginScopes: [] }],
  ['wrong Google account', { loginEmail: 'other@gmail.com' }],
  ['cancelled browser consent', { loginError: 'access_denied' }],
]) test('explicit authorization with ' + label + ' leaves saved tokens intact and never injects or restarts', async () => {
  const f = scopeWorkflow(options);
  await f.service.reAuthenticateWorkflow(f.account.email);
  assert.deepEqual(f.calls.stored, []);
  assert.deepEqual(f.calls.injected, []);
});

test('a silent check updates old scope metadata without requesting browser consent', async () => {
  const f = scopeWorkflow({ granted: [OAUTH.AICODE_SCOPE], initialScopes: [] });
  await f.service.checkSavedAuthorizations();
  assert.equal(await f.service.getAccountAuthorizationStatus(f.account.email), 'ready');
  assert.deepEqual(f.calls.login, []);
  assert.deepEqual(f.calls.injected, []);
});

test('a network failure while checking activation keeps the saved login and does not request re-authentication', async () => {
  const f = scopeWorkflow({ refreshError: new Error('connect timeout') });
  assert.equal(await f.service.switchAccountWorkflow(f.account.email, false), 'error');
  assert.equal(f.account.status, 'active');
  assert.deepEqual(f.calls.login, []);
  assert.deepEqual(f.calls.stored, []);
  assert.deepEqual(f.calls.injected, []);
});

test('a revoked refresh token is labelled for re-sign-in without launching a browser during activation', async () => {
  const f = scopeWorkflow({ refreshError: new OAuthRefreshError('invalid_grant', 400) });
  assert.equal(await f.service.switchAccountWorkflow(f.account.email, false), 'error');
  assert.equal(await f.service.getAccountAuthorizationStatus(f.account.email), 'needsLogin');
  assert.deepEqual(f.calls.login, []);
  assert.deepEqual(f.calls.stored, []);
  assert.deepEqual(f.calls.injected, []);
});

test('simultaneous activation requests schedule only one switch', async () => {
  const f = scopeWorkflow({ granted: [OAUTH.AICODE_SCOPE] });
  const first = f.service.switchAccountWorkflow(f.account.email, false);
  assert.equal(await f.service.switchAccountWorkflow(f.account.email, false), 'cancelled');
  assert.equal(await first, 'scheduled');
  assert.equal(f.calls.injected.length, 1);
});

test('valid OAuth authorization with VALIDATION_REQUIRED is rejected before any IDE shutdown or browser action', async () => {
  browserUrls.length = 0;
  const f = scopeWorkflow({ granted: [OAUTH.AICODE_SCOPE], eligibility: { status: 'verificationRequired', reasonCode: 'VALIDATION_REQUIRED',
    reason: 'Verify your account to continue.', checkedAt: new Date().toISOString(), verificationUrl: 'https://accounts.google.com/v3/signin/continue?plt=test' } });
  assert.equal(await f.service.switchAccountWorkflow(f.account.email, false), 'eligibilityRequired');
  assert.equal(f.account.eligibility.reasonCode, 'VALIDATION_REQUIRED');
  assert.deepEqual(f.calls.injected, []);
  assert.deepEqual(f.calls.login, []);
  assert.deepEqual(browserUrls, []);
});

test('the explicit service-verification action opens the official URL for the selected account, then availability can be rechecked', async () => {
  browserUrls.length = 0;
  const f = scopeWorkflow({ granted: [OAUTH.AICODE_SCOPE], eligibility: { status: 'verificationRequired', reasonCode: 'VALIDATION_REQUIRED',
    checkedAt: new Date().toISOString(), verificationUrl: 'https://accounts.google.com/v3/signin/continue?plt=test&authuser' } });
  await f.service.verifyAccountEligibilityWorkflow(f.account.email, true);
  assert.equal(browserUrls.length, 1);
  const url = new URL(browserUrls[0]);
  assert.equal(url.hostname, 'accounts.google.com');
  assert.equal(url.searchParams.get('authuser'), f.account.email);
  assert.deepEqual(f.calls.login, []);
  f.eligibilityService.check = async () => ({ status: 'eligible', checkedAt: new Date().toISOString() });
  await f.service.verifyAccountEligibilityWorkflow(f.account.email, false);
  assert.equal(browserUrls.length, 1);
  assert.equal(f.account.eligibility.status, 'eligible');
  assert.equal(await f.service.switchAccountWorkflow(f.account.email, false), 'scheduled');
});

test('service rejection after restart reports its reason and real email instead of a generic missing account', async t => {
  const f = await setup(t, true);
  fs.mkdirSync(path.dirname(f.resultPath), { recursive: true });
  fs.writeFileSync(f.resultPath, JSON.stringify({ operationId: 'verification-required', email: 'target@gmail.com', phase: 'awaitingVerification' }));
  const original = runtime.readRuntimeIdentity;
  runtime.readRuntimeIdentity = async () => ({ email: 'target@gmail.com', pid: process.pid, status: 'verificationRequired', error: 'Verify your account.' });
  t.after(() => { runtime.readRuntimeIdentity = original; });
  assert.equal(await f.service.verifyPendingSwitch({ timeoutMs: 20 }), false);
  const result = JSON.parse(fs.readFileSync(f.resultPath));
  assert.equal(result.reasonCode, 'VALIDATION_REQUIRED');
  assert.equal(result.actualEmail, 'target@gmail.com');
  assert.match(result.error, /verification|验证/);
  assert.equal(messages.some(message => message.kind === 'info'), false);
});

test('a saved refresh token for a different Google account is rejected before injection', async () => {
  let injected = false;
  let tokensStored = false;
  const repo = {
    getAccount: async () => ({ email: 'target@example.com' }),
    getTokens: async () => ({ refreshToken: 'wrong-account-refresh-token' }),
    storeTokens: async () => { tokensStored = true; },
  };
  const auth = { refreshAccessToken: async () => ({ accessToken: 'fresh-token', refreshToken: 'wrong-account-refresh-token', expiresIn: 3600 }),
    fetchUserProfile: async () => ({ email: 'other@example.com' }) };
  const service = new AccountService(auth, {}, repo, { injectAccountState: async () => { injected = true; } });
  assert.equal(await service.switchAccountWorkflow('target@example.com', false), 'error');
  assert.equal(injected, false);
  assert.equal(tokensStored, false);
});
