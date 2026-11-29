const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const { ProtobufUtils } = require('../dist/core/utils/protobuf.utils.js');
const { STATE_DB_KEYS: KEYS, OAUTH } = require('../dist/core/constants/app.constants.js');

async function fixture(test) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-multi-switch-test-'));
  test.after(() => {
    assert.ok(path.resolve(directory).startsWith(path.resolve(os.tmpdir()) + path.sep + 'ag-multi-switch-test-'));
    fs.rmSync(directory, { recursive: true, force: true });
  });
  const SQL = await require('sql.js')();
  const dbFile = path.join(directory, 'state.vscdb');
  const db = new SQL.Database();
  db.run('CREATE TABLE ItemTable (key TEXT PRIMARY KEY, value TEXT)');
  const oldSync = 'secret://' + JSON.stringify({ key: 'antigravity.authSync', extensionId: 'google.google-antigravity' });
  const unrelatedSync = 'secret://' + JSON.stringify({ extensionId: 'other.extension', key: 'antigravity.authSync' });
  const savedAccount = 'secret://' + JSON.stringify({ extensionId: 'freestar.ag-multi', key: 'antigravity.account.old@example.com.refreshToken' });
  const oldUser = ProtobufUtils.createUnifiedStateEntry('userStatusSentinelKey', ProtobufUtils.createUserStatusPayload('old@example.com', 'Old Account'));
  for (const [key, value] of [
    [KEYS.USER_STATUS, oldUser],
    [KEYS.OAUTH_TOKEN, 'old-oauth'],
    [KEYS.MODERN_STORAGE, JSON.stringify({ savedDuringShutdown: true, 'antigravity.lastInstalledReleaseBaseUrl': 'keep-this',
      'antigravity-storage': { 'agy.onboarding.lastLoginUsername': 'old@example.com', unrelatedPreference: 'preserve' } })],
    [KEYS.PROFILE_URL, 'old-avatar'], [KEYS.ENTERPRISE_PREFS, 'old-project'], [KEYS.AUTH_STATUS, '{"signedIn":true,"email":"old@example.com"}'],
    [oldSync, 'old-encrypted-sync'], [unrelatedSync, 'unrelated-secret'], [savedAccount, 'saved-refresh-token'], ['editor.preference', 'keep'],
  ]) db.run('INSERT INTO ItemTable VALUES (?,?)', [key, value]);
  fs.writeFileSync(dbFile, Buffer.from(db.export()));
  db.close();
  const tokenFile = path.join(directory, 'standalone-token');
  fs.writeFileSync(tokenFile, '{"token":{"refresh_token":"old-token"}}');
  const storageFile = path.join(directory, 'storage.json');
  fs.writeFileSync(storageFile, '{"unrelated":"keep","telemetry.machineId":"old-machine"}');
  const payload = {
    version: 1, operationId: 'fixture-operation', email: 'target@example.com',
    tokens: { accessToken: 'target-access-token', refreshToken: 'target-refresh-token', expiresAt: Math.floor(Date.now() / 1000) + 3600, scopes: [OAUTH.AICODE_SCOPE] },
    isGcpTos: false, dbPaths: [dbFile], nativeAuth: true, nativeTokenFile: tokenFile,
    rows: [
      { key: KEYS.OAUTH_TOKEN, value: ProtobufUtils.createUnifiedOAuthToken('target-access-token', 'target-refresh-token', Math.floor(Date.now() / 1000) + 3600, false, undefined, 'target@example.com') },
      { key: KEYS.USER_STATUS, value: ProtobufUtils.createUnifiedStateEntry('userStatusSentinelKey', ProtobufUtils.createUserStatusPayload('target@example.com', '目标账户')) },
      { key: KEYS.PROFILE_URL, value: null }, { key: KEYS.ENTERPRISE_PREFS, value: null }, { key: KEYS.AUTH_STATUS, value: null },
    ],
    modernStoragePatch: { 'agy.onboarding.lastLoginUsername': 'target@example.com', 'agy.onboarding.lastLoginIsGcpTos': 'false' },
    storageJsonPath: storageFile, storageJsonPatch: { 'telemetry.machineId': 'new-machine' },
    executable: process.execPath, relaunchArgs: [], resultPath: path.join(directory, 'result.json'), lockPath: path.join(directory, 'switch.lock'), processIds: [],
  };
  let credential = '{"token":{"refresh_token":"native-old"},"id_token_email":"old@example.com"}';
  const credentials = { read: async () => credential, write: async value => { credential = value; }, remove: async () => { credential = undefined; } };
  const readDatabase = () => {
    const current = new SQL.Database(fs.readFileSync(dbFile));
    try { return Object.fromEntries(current.exec('SELECT key,value FROM ItemTable')[0].values); }
    finally { current.close(); }
  };
  return { directory, SQL, dbFile, tokenFile, storageFile, payload, credentials, readDatabase, oldSync, unrelatedSync, savedAccount };
}
module.exports = { fixture, ProtobufUtils, KEYS };
