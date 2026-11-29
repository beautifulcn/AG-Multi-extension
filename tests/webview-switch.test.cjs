const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const messages = [];
const vscode = {
  env: { appName: 'Antigravity IDE' },
  workspace: { getConfiguration: () => ({ get: (_key, fallback) => fallback }) },
  window: { createOutputChannel: () => ({ appendLine() {} }), showWarningMessage: async () => { throw new Error('The panel must delegate confirmation to the switch service.'); } },
  Uri: { joinPath: (...parts) => parts.join('/') },
  commands: { executeCommand: async () => {} },
};
const originalLoad = Module._load;
Module._load = function(request, parent, isMain) { return request === 'vscode' ? vscode : originalLoad.call(this, request, parent, isMain); };
const { AccountsWebviewProvider } = require('../dist/presentation/providers/accounts-webview.provider.js');
Module._load = originalLoad;

function panel(result = 'scheduled') {
  messages.length = 0;
  let receive;
  const calls = [];
  const service = { onAccountsChanged: () => {},
    switchAccountWorkflow: async (email, confirm) => { calls.push({ action: 'switch', email, confirm }); return result; },
    reAuthenticateWorkflow: async email => { calls.push({ action: 'auth', email }); },
  };
  const provider = new AccountsWebviewProvider('/extension', { getAllAccounts: async () => [] }, service);
  provider.detectAndPinActiveAccount = async () => {};
  provider.refresh = async () => {};
  provider.resolveWebviewView({ webview: { onDidReceiveMessage: callback => { receive = callback; }, postMessage: message => messages.push(message) } }, {}, {});
  return { receive: message => receive(message), calls };
}

test('the panel activate button delegates to one restart confirmation and never substitutes re-authentication', async () => {
  const f = panel();
  await f.receive({ command: 'switchAccount', email: 'ready@gmail.com' });
  assert.deepEqual(f.calls, [{ action: 'switch', email: 'ready@gmail.com', confirm: true }]);
  assert.deepEqual(messages, []);
});

test('a missing authorization result releases the panel buttons without starting a browser action', async () => {
  const f = panel('authorizationRequired');
  await f.receive({ command: 'switchAccount', email: 'old@gmail.com' });
  assert.equal(f.calls.length, 1);
  assert.equal(f.calls[0].action, 'switch');
  assert.deepEqual(messages, [{ command: 'accountActionFinished', email: 'old@gmail.com' }]);
});

test('only the explicit authorization button invokes the re-authentication workflow', async () => {
  const f = panel();
  await f.receive({ command: 'reAuthenticate', email: 'old@gmail.com' });
  assert.deepEqual(f.calls, [{ action: 'auth', email: 'old@gmail.com' }]);
  assert.deepEqual(messages, [{ command: 'accountActionFinished', email: 'old@gmail.com' }]);
});

test('the rendered panel distinguishes ready accounts from saved accounts needing new permissions', async () => {
  const accounts = ['ready@gmail.com', 'old@gmail.com'].map(email => ({ email, displayName: email, balances: {}, status: 'active', isActive: false }));
  const repo = { getAccountSummaries: async () => accounts, getPreferredModel: async () => null, setPreferredModel: async () => {} };
  const service = { onAccountsChanged: () => {}, getAccountAuthorizationStatus: async email => email === 'ready@gmail.com' ? 'ready' : 'needsPermissions' };
  const provider = new AccountsWebviewProvider('/extension', repo, service);
  const html = await provider._getHtmlForWebview({ asWebviewUri: uri => uri });
  assert.match(html, /onclick="handleSwitchAccount\(this, 'ready@gmail\.com'\)"/);
  assert.doesNotMatch(html, /onclick="handleSwitchAccount\(this, 'old@gmail\.com'\)"/);
  assert.match(html, /onclick="handleReAuthenticate\(this, 'old@gmail\.com'\)"/);
  assert.match(html, /Needs permissions/);
});

test('fully authorized accounts needing service verification get a verification action instead of activation', async () => {
  const account = { email: 'verify@gmail.com', displayName: 'Verify', balances: {}, status: 'active', isActive: false,
    eligibility: { status: 'verificationRequired', reasonCode: 'VALIDATION_REQUIRED', checkedAt: new Date().toISOString() } };
  const repo = { getAccountSummaries: async () => [account], getPreferredModel: async () => null, setPreferredModel: async () => {} };
  const service = { onAccountsChanged: () => {}, getAccountAuthorizationStatus: async () => 'ready' };
  const provider = new AccountsWebviewProvider('/extension', repo, service);
  const html = await provider._getHtmlForWebview({ asWebviewUri: uri => uri });
  assert.match(html, /'verifyEligibility'/);
  assert.match(html, /'checkEligibility'/);
  assert.doesNotMatch(html, /onclick="handleSwitchAccount\(this, 'verify@gmail\.com'\)"/);
});
