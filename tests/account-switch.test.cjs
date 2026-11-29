const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { fixture, ProtobufUtils, KEYS } = require('./switch-fixture.cjs');
const { performSwitch, encryptPayload, decryptPayload, atomicWrite } = require('../dist/infrastructure/storage/inject-worker.js');
const { waitForAntigravityExit, captureAntigravityProcesses } = require('../dist/infrastructure/storage/antigravity-processes.js');

test('switch replaces native OAuth credentials and IDE account together, preserving unrelated data', async t => {
  const f = await fixture(t);
  const before = fs.readFileSync(f.dbFile);
  await performSwitch(f.payload, { credentials: f.credentials, SQL: f.SQL });
  const native = JSON.parse(await f.credentials.read());
  assert.equal(native.id_token_email, 'target@example.com');
  assert.equal(native.auth_method, 'consumer');
  assert.equal(native.token.refresh_token, 'target-refresh-token');
  assert.equal(native.token.access_token, 'target-access-token');
  assert.equal(Date.parse(native.token.expiry), f.payload.tokens.expiresAt * 1000);
  const data = f.readDatabase();
  assert.equal(ProtobufUtils.extractUserStatusEmail(data[KEYS.USER_STATUS]), 'target@example.com');
  const oauth = ProtobufUtils.getUnifiedValue(data[KEYS.OAUTH_TOKEN], 'oauthTokenInfoSentinelKey');
  assert.equal(Buffer.from(ProtobufUtils.getBytesField(Buffer.from(oauth, 'base64'), 3)).toString(), native.token.refresh_token);
  assert.equal(JSON.parse(ProtobufUtils.getUnifiedValue(data[KEYS.OAUTH_TOKEN], 'authStateWithContextSentinelKey')).state, 'signedIn');
  const modern = JSON.parse(data[KEYS.MODERN_STORAGE]);
  assert.equal(modern.savedDuringShutdown, true);
  assert.equal(modern['antigravity-storage'].unrelatedPreference, 'preserve');
  assert.equal(modern['antigravity-storage']['agy.onboarding.lastLoginUsername'], 'target@example.com');
  assert.equal(data[f.oldSync], undefined);
  assert.equal(data[f.unrelatedSync], 'unrelated-secret');
  assert.equal(data[f.savedAccount], 'saved-refresh-token');
  assert.equal(data['editor.preference'], 'keep');
  for (const key of [KEYS.PROFILE_URL, KEYS.ENTERPRISE_PREFS, KEYS.AUTH_STATUS]) assert.equal(data[key], undefined);
  assert.equal(JSON.parse(fs.readFileSync(f.tokenFile)).id_token_email, 'target@example.com');
  assert.deepEqual(JSON.parse(fs.readFileSync(f.storageFile)), { unrelated: 'keep', 'telemetry.machineId': 'new-machine' });
  assert.deepEqual(fs.readFileSync(f.dbFile + '.backup.1'), before);
});

test('a second database write failure restores both databases, native credential and token file', async t => {
  const f = await fixture(t);
  const other = path.join(f.directory, 'profile.vscdb');
  fs.copyFileSync(f.dbFile, other);
  f.payload.dbPaths.push(other);
  const before = new Map([f.dbFile, other, f.tokenFile, f.storageFile].map(file => [file, fs.readFileSync(file)]));
  const nativeBefore = await f.credentials.read();
  await assert.rejects(performSwitch(f.payload, { credentials: f.credentials, SQL: f.SQL, write: async (file, data) => {
    if (file === other) throw new Error('Simulated sharing violation');
    await atomicWrite(file, data);
  } }), /sharing violation/);
  for (const [file, contents] of before) assert.ok(fs.readFileSync(file).equals(contents), path.basename(file) + ' restored byte for byte');
  assert.equal(await f.credentials.read(), nativeBefore);
});

test('native credential failure prevents any IDE state change', async t => {
  const f = await fixture(t);
  const before = fs.readFileSync(f.dbFile);
  const nativeBefore = await f.credentials.read();
  let writes = 0;
  const credentials = { ...f.credentials, write: async value => {
    if (++writes === 1) throw new Error('Credential store locked');
    await f.credentials.write(value);
  } };
  await assert.rejects(performSwitch(f.payload, { credentials, SQL: f.SQL }), /locked/);
  assert.deepEqual(fs.readFileSync(f.dbFile), before);
  assert.equal(await f.credentials.read(), nativeBefore);
});

test('the detached worker rejects missing AI Code grants before touching any authentication store', async t => {
  const f = await fixture(t);
  const before = fs.readFileSync(f.dbFile);
  const nativeBefore = await f.credentials.read();
  f.payload.tokens.scopes = [];
  await assert.rejects(performSwitch(f.payload, { credentials: f.credentials, SQL: f.SQL }), /AI Code permission/);
  assert.deepEqual(fs.readFileSync(f.dbFile), before);
  assert.equal(await f.credentials.read(), nativeBefore);
  assert.equal(fs.existsSync(f.dbFile + '.backup.1'), false);
});

test('native readback mismatch fails instead of reporting a successful injection', async t => {
  const f = await fixture(t);
  const before = fs.readFileSync(f.dbFile);
  const credentials = { read: async () => 'unchanged-old-credential', write: async () => {}, remove: async () => {} };
  await assert.rejects(performSwitch(f.payload, { credentials, SQL: f.SQL }), /verification failed/);
  assert.deepEqual(fs.readFileSync(f.dbFile), before);
});

test('uncheckpointed SQLite WAL prevents exporting an incomplete database', async t => {
  const f = await fixture(t);
  const before = fs.readFileSync(f.dbFile);
  const nativeBefore = await f.credentials.read();
  fs.writeFileSync(f.dbFile + '-wal', 'uncheckpointed changes');
  await assert.rejects(performSwitch(f.payload, { credentials: f.credentials, SQL: f.SQL }), /WAL/);
  assert.deepEqual(fs.readFileSync(f.dbFile), before);
  assert.equal(await f.credentials.read(), nativeBefore);
});

test('invalid extension storage fails before modifying credentials or preferences', async t => {
  const f = await fixture(t);
  const db = new f.SQL.Database(fs.readFileSync(f.dbFile));
  db.run('UPDATE ItemTable SET value=? WHERE key=?', ['{invalid', KEYS.MODERN_STORAGE]);
  fs.writeFileSync(f.dbFile, Buffer.from(db.export())); db.close();
  const before = fs.readFileSync(f.dbFile);
  const nativeBefore = await f.credentials.read();
  await assert.rejects(performSwitch(f.payload, { credentials: f.credentials, SQL: f.SQL }));
  assert.deepEqual(fs.readFileSync(f.dbFile), before);
  assert.equal(await f.credentials.read(), nativeBefore);
});

test('staged worker payload is encrypted and authenticated', async t => {
  const f = await fixture(t);
  const staged = encryptPayload(f.payload);
  assert.equal(staged.encrypted.includes(Buffer.from('target-refresh-token')), false);
  assert.equal(staged.encrypted.includes(Buffer.from('target-access-token')), false);
  assert.deepEqual(decryptPayload(staged.encrypted, staged.key), f.payload);
  staged.encrypted[30] ^= 1;
  assert.throws(() => decryptPayload(staged.encrypted, staged.key));
});

test('protobuf email parsing locates the sentinel and never treats display names as email', () => {
  const status = ProtobufUtils.createUserStatusPayload('real@example.com', '王保华');
  const topic = ProtobufUtils.createMultiEntryTopic([
    { sentinelKey: 'unrelated', value: 'not-user-status' },
    { sentinelKey: 'userStatusSentinelKey', value: Buffer.from(status).toString('base64') },
  ]);
  assert.equal(ProtobufUtils.extractUserStatusEmail(topic), 'real@example.com');
  assert.equal(ProtobufUtils.extractUserStatusEmail(ProtobufUtils.createUnifiedStateEntry('userStatusSentinelKey', ProtobufUtils.encodeStringField(3, '王保华'))), null);
  assert.equal(ProtobufUtils.extractUserStatusEmail(Buffer.from([10, 200, 1, 0]).toString('base64')), null);
});

test('process capture includes the IDE authentication backend but excludes another CLI', () => {
  const exe = path.join(path.parse(process.execPath).root, 'Antigravity IDE.exe');
  const list = [
    { pid: 1, parentPid: 0, executable: exe, started: '1' },
    { pid: 2, parentPid: 1, executable: path.join('backend', 'agy.exe'), started: '2' },
    { pid: 3, parentPid: 999, executable: path.join('other', 'agy.exe'), started: '3' },
  ];
  assert.deepEqual(captureAntigravityProcesses(exe, list).map(p => p.pid), [1, 2]);
});

test('process observation failure is not interpreted as IDE shutdown', async t => {
  const f = await fixture(t);
  await assert.rejects(waitForAntigravityExit(f.payload, { snapshot: () => { throw new Error('Process observation failed'); } }), /observation failed/);
});

test('a live editor is never force-killed after a cancelled shutdown', async t => {
  const f = await fixture(t);
  f.payload.executable = 'Antigravity IDE.exe';
  let stopped = false;
  await assert.rejects(waitForAntigravityExit(f.payload, {
    snapshot: () => [{ pid: 999, parentPid: 0, executable: f.payload.executable, started: 'now' }],
    stop: () => { stopped = true; }, sleep: async () => {}, timeoutMs: 5,
  }), /did not fully exit/);
  assert.equal(stopped, false);
});

test('PID reuse does not block exit or terminate an unrelated process', async t => {
  const f = await fixture(t);
  f.payload.executable = 'Antigravity IDE.exe';
  f.payload.processIds = [{ pid: 456, executable: 'agy.exe', started: 'original-process' }];
  let stopped = false;
  await waitForAntigravityExit(f.payload, {
    snapshot: () => [{ pid: 456, parentPid: 0, executable: 'agy.exe', started: 'reused-pid' }],
    stop: () => { stopped = true; }, sleep: async () => {},
  });
  assert.equal(stopped, false);
});
