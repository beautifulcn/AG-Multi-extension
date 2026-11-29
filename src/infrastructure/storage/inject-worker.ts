import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { spawn } from 'child_process';
import initSqlJs from 'sql.js';
import type { Database, SqlJsStatic } from 'sql.js';
import { NATIVE_AUTH, OAUTH, STATE_DB_KEYS } from '../../core/constants/app.constants';
import { NativeTokenStorage } from './native-token.storage';
import { waitForAntigravityExit } from './antigravity-processes';
import type { NativeCredentialStore, SwitchPayload } from './account-switch.types';
import { atomicWrite, decryptPayload, writeSwitchResult } from './account-switch.io';
export { atomicWrite, decryptPayload, encryptPayload, writeSwitchResult } from './account-switch.io';

export function createStoredToken(payload: Pick<SwitchPayload, 'email' | 'tokens' | 'isGcpTos'>): string {
  return JSON.stringify({
    token: { access_token: payload.tokens.accessToken, token_type: 'Bearer', refresh_token: payload.tokens.refreshToken,
      expiry: new Date(payload.tokens.expiresAt * 1000).toISOString(), expires_in: Math.max(0, payload.tokens.expiresAt - Math.floor(Date.now() / 1000)) },
    auth_method: payload.isGcpTos ? 'business' : 'consumer',
    id_token_email: payload.email,
    writer_id: crypto.randomBytes(32).toString('base64url'),
  });
}

function getValue(db: Database, key: string): string | undefined {
  const statement = db.prepare('SELECT value FROM ItemTable WHERE key = ?');
  try { statement.bind([key]); return statement.step() ? String(statement.get()[0]) : undefined; }
  finally { statement.free(); }
}

function obsoleteAuthSyncKeys(db: Database): string[] {
  const results = db.exec("SELECT key FROM ItemTable WHERE key LIKE 'secret://%'");
  return (results[0]?.values ?? []).flatMap((row: unknown[]) => {
    const key = String(row[0]);
    try {
      const secret = JSON.parse(key.slice('secret://'.length)) as { extensionId?: string; key?: string };
      return secret.key === NATIVE_AUTH.AUTH_SYNC_KEY && NATIVE_AUTH.EXTENSION_IDS.some(id => id === secret.extensionId?.toLowerCase()) ? [key] : [];
    } catch { return []; }
  });
}

function updateDatabase(db: Database, payload: SwitchPayload): void {
  const raw = getValue(db, STATE_DB_KEYS.MODERN_STORAGE);
  const modern = raw ? JSON.parse(raw) : {};
  if (!modern || typeof modern !== 'object' || Array.isArray(modern)) {throw new Error('Invalid Antigravity extension storage.');}
  const namespace = modern['antigravity-storage'] ?? {};
  if (!namespace || typeof namespace !== 'object' || Array.isArray(namespace)) {throw new Error('Invalid Antigravity onboarding storage.');}
  modern['antigravity-storage'] = { ...namespace, ...payload.modernStoragePatch };
  db.run('BEGIN');
  try {
    for (const { key, value } of payload.rows) {
      if (value === null) {db.run('DELETE FROM ItemTable WHERE key = ?', [key]);}
      else {db.run('INSERT OR REPLACE INTO ItemTable (key,value) VALUES (?,?)', [key, value]);}
    }
    db.run('INSERT OR REPLACE INTO ItemTable (key,value) VALUES (?,?)', [STATE_DB_KEYS.MODERN_STORAGE, JSON.stringify(modern)]);
    for (const key of obsoleteAuthSyncKeys(db)) {db.run('DELETE FROM ItemTable WHERE key = ?', [key]);}
    db.run('COMMIT');
  } catch (error) { db.run('ROLLBACK'); throw error; }
}

function verifyDatabase(db: Database, payload: SwitchPayload): void {
  const integrity = db.exec('PRAGMA quick_check');
  if (integrity[0]?.values[0]?.[0] !== 'ok') {throw new Error('State database integrity verification failed.');}
  for (const row of payload.rows) {
    if (getValue(db, row.key) !== (row.value ?? undefined)) {throw new Error('State database account verification failed.');}
  }
  const namespace = JSON.parse(getValue(db, STATE_DB_KEYS.MODERN_STORAGE) ?? '{}')['antigravity-storage'];
  for (const [key, value] of Object.entries(payload.modernStoragePatch)) {
    if (namespace?.[key] !== value) {throw new Error('Onboarding account verification failed.');}
  }
  if (obsoleteAuthSyncKeys(db).length) {throw new Error('Old authentication synchronization state remains.');}
}

function rollingBackup(file: string): void {
  for (let index = 4; index >= 1; index--) {
    if (fs.existsSync(`${file}.backup.${index}`)) {fs.renameSync(`${file}.backup.${index}`, `${file}.backup.${index + 1}`);}
  }
  fs.copyFileSync(file, `${file}.backup.1`);
}

/** Apply all authentication stores after shutdown, restoring them if any write fails. */
export async function performSwitch(payload: SwitchPayload, dependencies: {
  credentials?: NativeCredentialStore;
  write?: typeof atomicWrite;
  SQL?: SqlJsStatic;
} = {}): Promise<void> {
  if (payload.nativeAuth && !payload.isGcpTos && !payload.tokens.scopes?.includes(OAUTH.AICODE_SCOPE)) {
    throw new Error('The saved Google grant lacks Antigravity AI Code permission; re-authenticate the account before switching.');
  }
  const credentials = dependencies.credentials ?? new NativeTokenStorage();
  const write = dependencies.write ?? atomicWrite;
  const SQL = dependencies.SQL ?? await initSqlJs();
  const snapshots = new Map<string, Buffer | undefined>();
  const prepared = new Map<string, Buffer | string>();
  const previousCredential = payload.nativeAuth ? await credentials.read() : undefined;
  const nativeToken = createStoredToken(payload);
  for (const file of payload.dbPaths) {
    // sql.js cannot replay SQLite WAL files. A cleanly closed IDE checkpoints
    // them; refuse to export an incomplete snapshot if shutdown did not do so.
    if (fs.existsSync(`${file}-wal`) && fs.statSync(`${file}-wal`).size > 0) {throw new Error('State database has an uncheckpointed WAL; account data was not changed.');}
    const before = fs.readFileSync(file);
    snapshots.set(file, before);
    // sql.js takes ownership of its input array and can mutate it in place.
    // Keep the rollback snapshot separate from the database's working buffer.
    const db = new SQL.Database(new Uint8Array(before));
    try { updateDatabase(db, payload); verifyDatabase(db, payload); prepared.set(file, Buffer.from(db.export())); }
    finally { db.close(); }
    rollingBackup(file);
  }
  if (payload.nativeAuth && fs.existsSync(payload.nativeTokenFile)) {
    snapshots.set(payload.nativeTokenFile, fs.readFileSync(payload.nativeTokenFile));
    prepared.set(payload.nativeTokenFile, nativeToken);
  }
  if (payload.storageJsonPatch) {
    const before = fs.existsSync(payload.storageJsonPath) ? fs.readFileSync(payload.storageJsonPath) : undefined;
    snapshots.set(payload.storageJsonPath, before);
    const storage = before ? JSON.parse(before.toString('utf8')) : {};
    prepared.set(payload.storageJsonPath, JSON.stringify({ ...storage, ...payload.storageJsonPatch }, null, 2));
  }
  const changed: string[] = [];
  let credentialChanged = false;
  try {
    if (payload.nativeAuth) {
      credentialChanged = true;
      await credentials.write(nativeToken);
      if (await credentials.read() !== nativeToken) {throw new Error('Native OAuth credential verification failed.');}
    }
    for (const [file, data] of prepared) {
      changed.push(file);
      await write(file, data);
    }
    for (const file of payload.dbPaths) {
      const db = new SQL.Database(fs.readFileSync(file));
      try { verifyDatabase(db, payload); } finally { db.close(); }
    }
    if (payload.nativeAuth && await credentials.read() !== nativeToken) {throw new Error('Native OAuth credential changed during injection.');}
  } catch (error) {
    let rollbackFailed = false;
    for (const file of changed.reverse()) {
      try {
        const before = snapshots.get(file);
        if (before) {await atomicWrite(file, before);}
        else if (fs.existsSync(file)) {fs.unlinkSync(file);}
      } catch { rollbackFailed = true; }
    }
    if (credentialChanged) {
      try { if (previousCredential === undefined) {await credentials.remove();} else {await credentials.write(previousCredential);} }
      catch { rollbackFailed = true; }
    }
    if (rollbackFailed) {throw new Error('Account switch failed and rollback was incomplete; state database backups are available.', { cause: error });}
    throw error;
  }
}

export async function relaunchAntigravity(payload: Pick<SwitchPayload, 'executable' | 'relaunchArgs'>): Promise<void> {
  const environment = { ...process.env };
  for (const key of Object.keys(environment)) {
    if (/^(ELECTRON_RUN_AS_NODE|VSCODE_IPC_HOOK(?:_CLI)?|NODE_OPTIONS|VSCODE_HANDLES_UNCAUGHT_ERRORS)$/i.test(key)) {delete environment[key];}
  }
  await new Promise<void>((resolve, reject) => {
    const child = spawn(payload.executable, payload.relaunchArgs, { detached: true, stdio: 'ignore', windowsHide: true, env: environment });
    child.once('error', () => reject(new Error('Could not restart Antigravity.')));
    child.once('spawn', () => { child.unref(); resolve(); });
  });
}

async function main(): Promise<void> {
  const encryptedPath = process.argv[2];
  if (!encryptedPath || !process.send) {throw new Error('The account switch worker requires its parent IPC channel.');}
  let payload: SwitchPayload | undefined;
  let authorized = false;
  let ideExited = false;
  const log = (message: string): void => {
    try { fs.appendFileSync(path.join(path.dirname(encryptedPath), 'worker.log'), `${new Date().toISOString()} ${message}\n`); } catch { /* diagnostics only */ }
  };
  try {
    const key = await new Promise<Buffer>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Worker initialization timed out.')), 10000);
      process.once('message', (message: { type?: string; key?: string }) => {
        clearTimeout(timer);
        if (message.type !== 'prepare' || !message.key) {reject(new Error('Invalid worker initialization.'));}
        else {resolve(Buffer.from(message.key, 'base64'));}
      });
    });
    payload = decryptPayload(fs.readFileSync(encryptedPath), key);
    key.fill(0);
    if (payload.version !== 1 || !payload.dbPaths.length || !fs.existsSync(payload.executable)) {throw new Error('Invalid switch payload.');}
    // Load dependencies and validate native credential access before closing IDE.
    const SQL = await initSqlJs();
    const credentials = new NativeTokenStorage();
    if (payload.nativeAuth) {await credentials.read();}
    await writeSwitchResult(payload, 'preparing', { workerPid: process.pid });
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Worker was not authorized to begin.')), 15000);
      process.once('message', (message: { type?: string }) => {
        clearTimeout(timer);
        if (message.type !== 'begin') {reject(new Error('Invalid worker start request.'));}
        else { authorized = true; resolve(); }
      });
      process.once('disconnect', () => { if (!authorized) {reject(new Error('Parent disconnected before account switch began.'));} });
      process.send?.({ type: 'ready' });
    });
    await writeSwitchResult(payload, 'waitingForExit', { workerPid: process.pid });
    log('Waiting for Antigravity and its captured authentication backend to exit.');
    await waitForAntigravityExit(payload, { log });
    ideExited = true;
    await writeSwitchResult(payload, 'injecting', { workerPid: process.pid });
    await performSwitch(payload, { SQL, credentials });
    await writeSwitchResult(payload, 'awaitingVerification', { workerPid: process.pid });
    log('Native credentials and IDE state written and verified. Restarting Antigravity.');
    await relaunchAntigravity(payload);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Account switch worker failed.';
    log(message);
    if (payload) {
      await writeSwitchResult(payload, 'failed', { workerPid: process.pid, error: message });
      if (process.connected) {process.send?.({ type: 'error', error: message });}
      if (authorized && ideExited) {
        try { await relaunchAntigravity(payload); }
        catch { log('Could not reopen Antigravity after the failed switch.'); }
      }
    }
    process.exitCode = 1;
  } finally {
    if (fs.existsSync(encryptedPath)) {fs.unlinkSync(encryptedPath);}
    if (payload && fs.existsSync(payload.lockPath)) {
      try {
        const lock = JSON.parse(fs.readFileSync(payload.lockPath, 'utf8')) as { operationId?: string };
        if (lock.operationId === payload.operationId) {fs.unlinkSync(payload.lockPath);}
      } catch { /* preserve an unrecognized lock */ }
    }
    if (process.connected) {process.disconnect();}
  }
}

if (require.main === module) {main().catch(() => { process.exitCode = 1; });}
