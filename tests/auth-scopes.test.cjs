const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const { OAUTH } = require('../dist/core/constants/app.constants.js');

let browserUrl;
const vscode = { env: { openExternal: async uri => { browserUrl = uri; return true; } }, Uri: { parse: url => url },
  window: { createOutputChannel: () => ({ appendLine() {} }) } };
const originalLoad = Module._load;
Module._load = function(request, parent, isMain) { return request === 'vscode' ? vscode : originalLoad.call(this, request, parent, isMain); };
const { AuthService, OAuthRefreshError } = require('../dist/infrastructure/auth/auth.service.js');
const { OAuthServer } = require('../dist/infrastructure/auth/oauth.server.js');
const { HttpUtils } = require('../dist/core/network/http.utils.js');
const { AccountRepositoryImpl } = require('../dist/infrastructure/storage/account.repository.impl.js');
Module._load = originalLoad;

function mockRequests(t, handler) {
  const original = HttpUtils.request;
  HttpUtils.request = async (url, options) => ({ ok: true, status: 200, json: async () => handler(url, options) });
  t.after(() => { HttpUtils.request = original; });
}

function mockCallback(t) {
  const start = OAuthServer.prototype.start, wait = OAuthServer.prototype.waitForAuthCode;
  OAuthServer.prototype.start = async () => 8888;
  OAuthServer.prototype.waitForAuthCode = async () => 'test-code';
  t.after(() => { OAuthServer.prototype.start = start; OAuthServer.prototype.waitForAuthCode = wait; });
}

test('Google authorization requests AI Code scope and hints the account being upgraded', async t => {
  mockCallback(t);
  mockRequests(t, url => url === OAUTH.TOKEN_URL
    ? { access_token: 'test-access', refresh_token: 'test-refresh', expires_in: 3600, scope: OAUTH.AICODE_SCOPE }
    : { email: 'target@gmail.com', name: 'Target' });
  const result = await new AuthService().login('target@gmail.com');
  const url = new URL(browserUrl);
  assert.ok(url.searchParams.get('scope').split(' ').includes(OAUTH.AICODE_SCOPE));
  assert.equal(url.searchParams.get('login_hint'), 'target@gmail.com');
  assert.equal(url.searchParams.get('prompt'), 'consent');
  assert.equal(url.searchParams.get('access_type'), 'offline');
  assert.deepEqual(result.tokens.scopes, [OAUTH.AICODE_SCOPE]);
});

test('partial Google consent cannot be reported as a usable personal-account login', async t => {
  mockCallback(t);
  mockRequests(t, url => url === OAUTH.TOKEN_URL
    ? { access_token: 'test-access', refresh_token: 'test-refresh', expires_in: 3600, scope: 'https://www.googleapis.com/auth/userinfo.email' }
    : { email: 'target@gmail.com', name: 'Target' });
  await assert.rejects(new AuthService().login('target@gmail.com'), /permission|权限/);
});

test('refresh scopes come from Google rather than the current requested scope list', async t => {
  mockRequests(t, () => ({ access_token: 'test-access', expires_in: 3600,
    scope: 'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.email' }));
  const tokens = await new AuthService().refreshAccessToken('test-refresh');
  assert.equal(tokens.refreshToken, 'test-refresh');
  assert.deepEqual(tokens.scopes, ['https://www.googleapis.com/auth/userinfo.email']);
  assert.equal(tokens.scopes.includes(OAUTH.AICODE_SCOPE), false);
});

test('Google revocation is distinguished from a transient network failure', async t => {
  const original = HttpUtils.request;
  HttpUtils.request = async () => ({ ok: false, status: 400, json: async () => ({ error: 'invalid_grant' }) });
  t.after(() => { HttpUtils.request = original; });
  await assert.rejects(new AuthService().refreshAccessToken('test-refresh'), error =>
    error instanceof OAuthRefreshError && error.oauthError === 'invalid_grant' && error.status === 400);
});

test('omitted scopes are verified using Google tokeninfo instead of assuming authorization', async t => {
  const calls = [];
  mockRequests(t, (url, options) => {
    calls.push({ url, options });
    if (url === OAUTH.TOKEN_URL) return { access_token: 'test-access', expires_in: 3600 };
    const info = new URL(url);
    assert.equal(info.origin + info.pathname, OAUTH.TOKEN_INFO_URL);
    assert.equal(info.searchParams.get('access_token'), 'test-access');
    return { scope: OAUTH.AICODE_SCOPE };
  });
  const tokens = await new AuthService().refreshAccessToken('test-refresh');
  assert.equal(calls.length, 2);
  assert.deepEqual(tokens.scopes, [OAUTH.AICODE_SCOPE]);
});

test('account secret metadata retains granted scopes and still reads older stored tokens', async () => {
  const secrets = new Map();
  const repo = new AccountRepositoryImpl({ secrets: { get: async key => secrets.get(key), store: async (key, value) => secrets.set(key, value) } });
  const old = { accessToken: 'old-access', refreshToken: 'old-refresh', expiresAt: 123 };
  await repo.storeTokens('target@gmail.com', old);
  assert.deepEqual(await repo.getTokens('target@gmail.com'), { ...old, scopes: undefined });
  const current = { ...old, scopes: [OAUTH.AICODE_SCOPE] };
  await repo.storeTokens('target@gmail.com', current);
  assert.deepEqual(await repo.getTokens('target@gmail.com'), current);
});

test('a delayed background refresh cannot overwrite credentials from a newer consent flow', async () => {
  const secrets = new Map();
  const repo = new AccountRepositoryImpl({ secrets: { get: async key => secrets.get(key), store: async (key, value) => secrets.set(key, value) } });
  const previous = { accessToken: 'old-access', refreshToken: 'old-refresh', expiresAt: 123, scopes: [] };
  await repo.storeTokens('target@gmail.com', previous);
  const login = { accessToken: 'new-login', refreshToken: 'new-refresh', expiresAt: 999, scopes: [OAUTH.AICODE_SCOPE] };
  await repo.storeTokens('target@gmail.com', login);
  assert.equal(await repo.storeTokensIfUnchanged('target@gmail.com', { ...previous, accessToken: 'stale-refreshed-access' }, previous), false);
  assert.deepEqual(await repo.getTokens('target@gmail.com'), login);
});

test('token readers wait for the entire credential update instead of seeing mismatched token pairs', async () => {
  const secrets = new Map();
  let blockWrites = false, signalWrite, releaseWrite;
  const started = new Promise(resolve => { signalWrite = resolve; });
  const released = new Promise(resolve => { releaseWrite = resolve; });
  const repo = new AccountRepositoryImpl({ secrets: {
    get: async key => secrets.get(key),
    store: async (key, value) => {
      secrets.set(key, value);
      if (blockWrites && key.endsWith('.refreshToken')) { signalWrite(); await released; }
    },
  } });
  await repo.storeTokens('target@gmail.com', { accessToken: 'old-access', refreshToken: 'old-refresh', expiresAt: 1 });
  blockWrites = true;
  const current = { accessToken: 'new-access', refreshToken: 'new-refresh', expiresAt: 999, scopes: [OAUTH.AICODE_SCOPE] };
  const writing = repo.storeTokens('target@gmail.com', current);
  await started;
  let completed = false;
  const reading = repo.getTokens('target@gmail.com').then(value => { completed = true; return value; });
  await Promise.resolve();
  assert.equal(completed, false);
  releaseWrite();
  await writing;
  assert.deepEqual(await reading, current);
});
