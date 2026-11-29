const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { NativeTokenStorage } = require('../dist/infrastructure/storage/native-token.storage.js');

test('Windows Credential Manager stores UTF-8 OAuth JSON and supports replacing and removing it', { skip: process.platform !== 'win32' }, async () => {
  // A unique test target keeps the user's actual Antigravity credentials intact.
  const store = new NativeTokenStorage('ag-multi-test-' + crypto.randomUUID(), 'test-account');
  try {
    assert.equal(await store.read(), undefined);
    const oldValue = JSON.stringify({ token: { refresh_token: 'first-test-token' }, id_token_email: 'old@example.com', name: '旧账户' });
    await store.write(oldValue);
    assert.equal(await store.read(), oldValue);
    const target = JSON.stringify({ token: { refresh_token: 'second-test-token' }, id_token_email: 'target@example.com', name: '目标账户' });
    await store.write(target);
    assert.equal(await store.read(), target);
    await store.remove();
    assert.equal(await store.read(), undefined);
  } finally { await store.remove(); }
});
