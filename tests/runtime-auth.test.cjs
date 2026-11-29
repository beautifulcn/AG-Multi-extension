const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { fixture } = require('./switch-fixture.cjs');
const { readRuntimeIdentity } = require('../dist/infrastructure/storage/antigravity-runtime.js');

async function daemon(t, directory, email, pid = process.pid, authenticated = true) {
  const server = http.createServer((request, response) => {
    assert.equal(request.method, 'POST');
    assert.ok(['/exa.language_server_pb.LanguageServerService/GetAuthStatus', '/exa.language_server_pb.LanguageServerService/GetUserStatus'].includes(request.url));
    assert.equal(request.headers['x-codeium-csrf-token'], 'local-test-csrf');
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(request.url.endsWith('/GetAuthStatus') ? { authResult: typeof authenticated === 'object' ? authenticated : { hasValidAuth: authenticated } } : { userStatus: { email } }));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  fs.writeFileSync(path.join(directory, 'hub_' + server.address().port + '.json'), JSON.stringify({ pid, httpPort: server.address().port, csrfToken: 'local-test-csrf' }));
}

test('runtime identity comes from a live local backend, bypassing configured proxies', async t => {
  const f = await fixture(t);
  await daemon(t, f.directory, 'backend@example.com');
  const previous = process.env.HTTP_PROXY;
  process.env.HTTP_PROXY = 'http://127.0.0.1:1';
  t.after(() => { if (previous === undefined) delete process.env.HTTP_PROXY; else process.env.HTTP_PROXY = previous; });
  assert.deepEqual(await readRuntimeIdentity([f.directory]), { email: 'backend@example.com', pid: process.pid });
});

test('a stale daemon file does not prove a live authentication session', async t => {
  const f = await fixture(t);
  fs.writeFileSync(path.join(f.directory, 'hub_1.json'), JSON.stringify({ pid: 0, httpPort: 1, csrfToken: 'unused' }));
  assert.equal(await readRuntimeIdentity([f.directory]), undefined);
});

test('a cached user email cannot establish an active account when the backend authentication is invalid', async t => {
  const f = await fixture(t);
  await daemon(t, f.directory, 'cached@example.com', process.pid, false);
  assert.deepEqual(await readRuntimeIdentity([f.directory]), { email: null, pid: process.pid });
});

test('a signed-in but service-ineligible account retains its identity and explicit validation reason', async t => {
  const f = await fixture(t);
  await daemon(t, f.directory, 'target@example.com', process.pid, { uiMessage: 'Verify your account.',
    ineligible: { verificationUrl: 'https://accounts.google.com/v3/signin/continue?plt=test' } });
  assert.deepEqual(await readRuntimeIdentity([f.directory]), { email: 'target@example.com', pid: process.pid,
    status: 'verificationRequired', error: 'Verify your account.' });
});

test('conflicting live backends prevent choosing an arbitrary active account', async t => {
  const f = await fixture(t);
  await daemon(t, f.directory, 'first@example.com');
  await daemon(t, f.directory, 'second@example.com', process.ppid);
  await assert.rejects(readRuntimeIdentity([f.directory]), /conflicting accounts/);
});
