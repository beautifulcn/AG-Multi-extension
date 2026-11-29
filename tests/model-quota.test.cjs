const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');

const vscode = {
  env: { appName: 'Test Editor' },
  workspace: { getConfiguration: () => ({ get: (_key, fallback) => fallback }) },
  window: { createOutputChannel: () => ({ appendLine() {} }), showInformationMessage: async () => {} },
  EventEmitter: class { event = () => ({ dispose() {} }); fire() {} },
  Uri: { joinPath: (...parts) => parts.join('/') },
};
const originalLoad = Module._load;
Module._load = function(request, parent, isMain) {
  return request === 'vscode' ? vscode : originalLoad.call(this, request, parent, isMain);
};
const { BalanceService } = require('../dist/infrastructure/api/balance.service.js');
const { ApiClient } = require('../dist/core/network/api.client.js');
const { API } = require('../dist/core/constants/app.constants.js');
const { AccountService } = require('../dist/features/accounts/account.service.js');
const { AccountsWebviewProvider } = require('../dist/presentation/providers/accounts-webview.provider.js');
Module._load = originalLoad;

const weeklyReset = '2026-12-06T04:12:29Z';
const fiveHourReset = '2026-11-29T09:12:29Z';
const models = {
  'claude-opus-4-6-thinking': { quotaInfo: { remainingFraction: 1, resetTime: weeklyReset } },
  'claude-sonnet-4-6': { quotaInfo: { remainingFraction: 1, resetTime: weeklyReset } },
  'gpt-oss-120b-medium': { quotaInfo: { remainingFraction: 1, resetTime: weeklyReset } },
  'gemini-4-hydrogen-low': { quotaInfo: { resetTime: weeklyReset } },
};
const bucket = (window, remainingFraction, extra = {}) => ({
  bucketId: '3p-' + window, window, remainingFraction,
  resetTime: window === 'weekly' ? weeklyReset : fiveHourReset, ...extra,
});
const summary = buckets => ({ groups: [{ displayName: 'Claude and GPT models', buckets }] });

function mockApi(t, options = {}) {
  const calls = [];
  const original = ApiClient.request;
  ApiClient.request = async (url, request) => {
    calls.push({ url, request });
    if (url.endsWith(':loadCodeAssist')) {
      if (options.loadError) throw new Error('Project lookup unavailable');
      return { currentTier: { id: 'free-tier', name: 'Free' }, cloudaicompanionProject: 'aicode-consumers' };
    }
    if (url.endsWith(':fetchAvailableModels')) {
      if (options.modelHost && new URL(url).host !== options.modelHost) throw new Error('Models unavailable');
      return { models: options.models ?? models };
    }
    if (url.endsWith(':retrieveUserQuotaSummary')) {
      if (options.summaryError) throw new Error('Quota summary unavailable');
      return options.summary ?? summary([bucket('weekly', 0), bucket('5h', 0, { disabled: true })]);
    }
    throw new Error('Unexpected API endpoint');
  };
  t.after(() => { ApiClient.request = original; });
  return calls;
}

test('refresh replaces stale Claude/GPT 100% with the exhausted shared weekly quota', async t => {
  const calls = mockApi(t);
  const result = await new BalanceService().getBalanceInfo('test-access');
  for (const model of ['claude-opus-4-6-thinking', 'claude-sonnet-4-6', 'gpt-oss-120b-medium']) {
    assert.equal(result.balances[model].value, 0, model + ' must match the official weekly quota');
    assert.equal(result.balances[model].resetTime, weeklyReset);
  }
  assert.equal(result.balances['gemini-4-hydrogen-low'].value, 0);
  assert.equal(result.hasError, false);
  const quotaRequest = calls.find(call => call.url.endsWith(':retrieveUserQuotaSummary'));
  const modelRequest = calls.find(call => call.url.endsWith(':fetchAvailableModels'));
  assert.ok(quotaRequest, 'The refresh must query the grouped quota API');
  assert.equal(new URL(quotaRequest.url).origin, new URL(modelRequest.url).origin);
  assert.deepEqual(quotaRequest.request.body, { project: 'aicode-consumers' });
  assert.equal(quotaRequest.request.accessToken, 'test-access');
});

for (const scenario of [
  { name: 'weekly exhaustion overrides an available five-hour window', buckets: [bucket('weekly', 0), bucket('5h', 1)], value: 0, resetTime: weeklyReset },
  { name: 'five-hour exhaustion blocks an available weekly quota', buckets: [bucket('weekly', 0.8), bucket('5h', 0)], value: 0, resetTime: fiveHourReset },
  { name: 'a disabled five-hour bucket does not exhaust a positive weekly quota', buckets: [bucket('weekly', 0.65), bucket('5h', 0, { disabled: true })], value: 65, resetTime: weeklyReset },
  { name: 'the smaller active quota determines the displayed availability', buckets: [bucket('weekly', 0.8), bucket('5h', 0.25)], value: 25, resetTime: fiveHourReset },
  { name: 'both exhausted windows remain blocked until the later reset', buckets: [bucket('5h', 0), bucket('weekly', 0)], value: 0, resetTime: weeklyReset },
]) {
  test(scenario.name, async t => {
    mockApi(t, { summary: summary(scenario.buckets) });
    const result = await new BalanceService().getBalanceInfo('test-access');
    assert.equal(result.balances['claude-sonnet-4-6'].value, scenario.value);
    assert.equal(result.balances['claude-sonnet-4-6'].resetTime, scenario.resetTime);
    assert.equal(result.hasError, false);
  });
}

test('quota summaries populate third-party models even when the catalog omits quotaInfo', async t => {
  mockApi(t, { models: { 'claude-sonnet-4-6': { displayName: 'Claude Sonnet' } } });
  const result = await new BalanceService().getBalanceInfo('test-access');
  assert.equal(result.balances['claude-sonnet-4-6'].value, 0);
  assert.equal(result.hasError, false);
});

test('legacy flat quota buckets still override stale third-party model percentages', async t => {
  mockApi(t, { summary: { buckets: [bucket('weekly', 0.4)] } });
  const result = await new BalanceService().getBalanceInfo('test-access');
  assert.equal(result.balances['gpt-oss-120b-medium'].value, 40);
});

test('model fallback queries the quota summary from the same backend', async t => {
  const host = new URL(API.FETCH_MODELS_URLS[1]).host;
  const calls = mockApi(t, { modelHost: host });
  const result = await new BalanceService().getBalanceInfo('test-access');
  assert.equal(result.balances['claude-sonnet-4-6'].value, 0);
  assert.deepEqual(calls.filter(call => call.url.endsWith(':retrieveUserQuotaSummary')).map(call => new URL(call.url).host), [host]);
});

test('a failed quota summary cannot silently fall back to synthetic third-party 100%', async t => {
  const calls = mockApi(t, { summaryError: true });
  const result = await new BalanceService().getBalanceInfo('test-access');
  assert.equal(result.hasError, true);
  assert.equal(result.balances['claude-sonnet-4-6'], undefined);
  assert.equal(result.balances['gpt-oss-120b-medium'], undefined);
  assert.equal(result.balances['gemini-4-hydrogen-low'].value, 0);
  assert.equal(calls.filter(call => call.url.endsWith(':fetchAvailableModels')).length, 1,
    'A reachable backend must not be replaced by another quota environment');
});

test('missing, malformed and amount-only quota buckets do not manufacture a percentage', async t => {
  mockApi(t, { summary: summary([
    bucket('weekly', undefined, { remainingAmount: 500 }), bucket('5h', null), bucket('other', 'not-a-number'),
  ]) });
  const result = await new BalanceService().getBalanceInfo('test-access');
  assert.equal(result.hasError, true);
  assert.equal(result.balances['claude-sonnet-4-6'], undefined);
});

function accountFixture() {
  const account = { email: 'account@example.com', name: 'Account', plan: 'free', status: 'active',
    projectId: 'saved-project', balances: { 'claude-sonnet-4-6': { value: 100, resetTime: weeklyReset } }, isActive: false };
  const repo = {
    getAllAccounts: async () => [account], getAccount: async () => account,
    getAccountSummaries: async () => [{ ...account, displayName: account.name }],
    getTokens: async () => ({ accessToken: 'account-access', refreshToken: 'account-refresh', expiresAt: Date.now() / 1000 + 3600 }),
    updateAccount: async (_email, updates) => { Object.assign(account, updates); },
    setBalancesLastRefreshed: async () => {}, getPreferredModel: async () => null, setPreferredModel: async () => {},
  };
  const service = new AccountService({}, new BalanceService(), repo, {});
  service.getAccountAuthorizationStatus = async () => 'ready';
  return { account, repo, service };
}

test('the panel refresh button persists and renders corrected third-party quotas', async t => {
  mockApi(t);
  const { account, repo, service } = accountFixture();
  const provider = new AccountsWebviewProvider('/extension', repo, service);
  provider.detectAndPinActiveAccount = async () => {};
  provider.getDisplayOrderEmails = async () => [account.email];
  provider.refresh = async () => {};
  let receive;
  const messages = [];
  provider.resolveWebviewView({ webview: {
    onDidReceiveMessage: callback => { receive = callback; }, postMessage: message => { messages.push(message); },
  } }, {}, {});
  await receive({ command: 'refreshAccounts' });
  assert.equal(account.balances['claude-sonnet-4-6'].value, 0);
  assert.ok(account.lastRefreshedAt);
  assert.equal(messages.find(message => message.command === 'accountRefreshDone').balances['gpt-oss-120b-medium'].value, 0);
  assert.ok(messages.some(message => message.command === 'refreshFinished'));
  provider.isAntigravityEditor = () => true;
  const html = await provider._getHtmlForWebview({ asWebviewUri: uri => uri });
  const cards = [...html.matchAll(/<div class="model-card[^]*?class="model-percentage[^]*?<\/div>/g)].map(match => match[0]);
  const thirdPartyCards = cards.filter(card => /data-model-key="(?:claude|gpt)/.test(card));
  assert.equal(thirdPartyCards.length, 3);
  assert.ok(thirdPartyCards.every(card => /class="model-percentage[^>]*">0%/.test(card)));
});

test('single-account refresh uses its saved project if project discovery is unavailable', async t => {
  const calls = mockApi(t, { loadError: true });
  const { account, service } = accountFixture();
  await service.refreshSingleAccountBalance(account.email);
  assert.equal(account.balances['claude-sonnet-4-6'].value, 0);
  const quotaCall = calls.find(call => call.url.endsWith(':retrieveUserQuotaSummary'));
  assert.deepEqual(quotaCall.request.body, { project: 'saved-project' });
  assert.equal(quotaCall.request.accessToken, 'account-access');
});

test('failed shared-quota refresh reports failure without marking stale data as freshly synced', async t => {
  mockApi(t, { summaryError: true });
  const { account, repo, service } = accountFixture();
  const previousRefresh = '2026-11-28T04:12:29Z';
  account.lastRefreshedAt = previousRefresh;
  const notices = [];
  const originalInfo = vscode.window.showInformationMessage;
  const originalWarning = vscode.window.showWarningMessage;
  vscode.window.showInformationMessage = async message => { notices.push({ type: 'success', message }); };
  vscode.window.showWarningMessage = async message => { notices.push({ type: 'warning', message }); };
  t.after(() => {
    vscode.window.showInformationMessage = originalInfo;
    vscode.window.showWarningMessage = originalWarning;
  });
  let successfulRefreshes = 0;
  repo.setBalancesLastRefreshed = async () => { successfulRefreshes++; };
  await service.refreshBalancesWorkflow(true);
  assert.equal(account.status, 'error');
  assert.equal(account.balances['claude-sonnet-4-6'], undefined);
  assert.equal(account.lastRefreshedAt, previousRefresh);
  assert.equal(successfulRefreshes, 0);
  assert.equal(notices.length, 1);
  assert.equal(notices[0].type, 'warning');
  assert.match(notices[0].message, /1/);
});

test('simultaneous account refreshes keep each account token and shared quota separate', async t => {
  const original = ApiClient.request;
  ApiClient.request = async (url, request) => {
    if (url.endsWith(':loadCodeAssist')) return { cloudaicompanionProject: 'aicode-consumers' };
    if (url.endsWith(':fetchAvailableModels')) return { models };
    assert.ok(url.endsWith(':retrieveUserQuotaSummary'));
    return summary([bucket('weekly', request.accessToken === 'empty-account-access' ? 0 : 0.75)]);
  };
  t.after(() => { ApiClient.request = original; });
  const [empty, available] = await Promise.all([
    new BalanceService().getBalanceInfo('empty-account-access'),
    new BalanceService().getBalanceInfo('available-account-access'),
  ]);
  assert.equal(empty.balances['claude-sonnet-4-6'].value, 0);
  assert.equal(available.balances['claude-sonnet-4-6'].value, 75);
});
