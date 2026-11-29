const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { fixture, ProtobufUtils, KEYS } = require('./switch-fixture.cjs');
const { encryptPayload } = require('../dist/infrastructure/storage/account-switch.io.js');

async function runWorker(t, fail) {
  const f = await fixture(t);
  const executable = path.join(f.directory, process.platform === 'win32' ? 'test-ide.exe' : 'test-ide');
  fs.copyFileSync(process.execPath, executable);
  fs.chmodSync(executable, 0o700);
  const marker = path.join(f.directory, 'restarted.json');
  const startup = path.join(f.directory, 'restart.cjs');
  fs.writeFileSync(startup, "require('node:fs').writeFileSync(process.argv[2],JSON.stringify({pid:process.pid}));");
  f.payload.executable = executable;
  f.payload.relaunchArgs = [startup, marker];
  f.payload.nativeAuth = false;
  if (fail) fs.writeFileSync(f.dbFile + '-wal', 'uncheckpointed');
  const before = fs.readFileSync(f.dbFile);
  const staged = encryptPayload(f.payload);
  const encryptedFile = path.join(f.directory, 'payload.enc');
  fs.writeFileSync(encryptedFile, staged.encrypted);
  fs.writeFileSync(f.payload.lockPath, JSON.stringify({ operationId: f.payload.operationId, pid: 0 }));
  const worker = spawn(process.execPath, [path.resolve(__dirname, '../dist/inject-worker.js'), encryptedFile],
    { stdio: ['ignore', 'ignore', 'pipe', 'ipc'], windowsHide: true });
  const ended = new Promise(resolve => worker.once('exit', code => resolve(code)));
  t.after(() => { if (worker.exitCode === null) worker.kill(); });
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Worker readiness timed out')), 20000);
    worker.once('error', error => { clearTimeout(timeout); reject(error); });
    worker.once('message', message => {
      clearTimeout(timeout);
      if (message.type === 'ready') resolve(); else reject(new Error('Worker preflight failed'));
    });
    worker.send({ type: 'prepare', key: staged.key.toString('base64') });
  });
  assert.equal(JSON.parse(fs.readFileSync(f.payload.resultPath)).phase, 'preparing');
  await new Promise((resolve, reject) => worker.send({ type: 'begin' }, error => error ? reject(error) : resolve()));
  worker.disconnect();
  const exitCode = await ended;
  const started = Date.now();
  while (!fs.existsSync(marker) && Date.now() - started < 10000) await new Promise(resolve => setTimeout(resolve, 25));
  assert.ok(fs.existsSync(marker), 'IDE is reopened after the worker exits');
  const restartedPid = JSON.parse(fs.readFileSync(marker)).pid;
  while (Date.now() - started < 10000) {
    try { process.kill(restartedPid, 0); } catch { break; }
    await new Promise(resolve => setTimeout(resolve, 25));
  }
  assert.equal(fs.existsSync(encryptedFile), false);
  assert.equal(fs.existsSync(f.payload.lockPath), false);
  return { f, before, exitCode, result: JSON.parse(fs.readFileSync(f.payload.resultPath)) };
}

test('real worker IPC prepares, writes and restarts without claiming runtime success', async t => {
  const { f, exitCode, result } = await runWorker(t, false);
  assert.equal(exitCode, 0);
  assert.equal(result.phase, 'awaitingVerification');
  assert.equal(ProtobufUtils.extractUserStatusEmail(f.readDatabase()[KEYS.USER_STATUS]), 'target@example.com');
});

test('a failed worker preserves old state and reopens the IDE to report the failure', async t => {
  const { f, before, exitCode, result } = await runWorker(t, true);
  assert.equal(exitCode, 1);
  assert.equal(result.phase, 'failed');
  assert.ok(fs.readFileSync(f.dbFile).equals(before));
});
