const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const originalLoad = Module._load;
Module._load = function(request, parent, isMain) { return request === 'vscode'
  ? { window: { createOutputChannel: () => ({ appendLine() {} }) } } : originalLoad.call(this, request, parent, isMain); };
const { parseEligibility, isGoogleVerificationUrl, EligibilityService } = require('../dist/infrastructure/api/eligibility.service.js');
const { ApiClient } = require('../dist/core/network/api.client.js');
const { API } = require('../dist/core/constants/app.constants.js');
Module._load = originalLoad;

test('OAuth scopes and available signup tiers do not bypass a service validation requirement', () => {
  const result = parseEligibility({ allowedTiers: [{ id: 'standard-tier', usesGcpTos: true }], ineligibleTiers: [{ tierId: 'free-tier',
    reasonCode: 'VALIDATION_REQUIRED', reasonMessage: 'Verify your account.', validationUrl: 'https://accounts.google.com/v3/signin/continue?plt=test' }] });
  assert.equal(result.status, 'verificationRequired');
  assert.equal(result.reasonCode, 'VALIDATION_REQUIRED');
  assert.equal(result.reason, 'Verify your account.');
  assert.ok(isGoogleVerificationUrl(result.verificationUrl));
});

test('an enrolled current or paid tier proves service eligibility', () => {
  assert.equal(parseEligibility({ currentTier: { id: 'free-tier' } }).status, 'eligible');
  assert.equal(parseEligibility({ paidTier: { id: 'premium-tier' } }).status, 'eligible');
});

test('signup choices without an enrolled tier remain unknown, and restrictions remain ineligible', () => {
  assert.equal(parseEligibility({ allowedTiers: [{ id: 'free-tier' }] }).status, 'unknown');
  assert.equal(parseEligibility({ ineligibleTiers: [{ reasonCode: 'RESTRICTED_AGE', reasonMessage: 'Account restriction.' }] }).status, 'ineligible');
});

test('verification links cannot redirect account actions to another site or an unsafe protocol', () => {
  for (const url of ['http://accounts.google.com', 'https://accounts.google.com.attacker.test', 'https://user:password@accounts.google.com', 'javascript:alert(1)']) {
    assert.equal(isGoogleVerificationUrl(url), false);
  }
});

test('eligibility is checked against the official production service without a model-quota fallback', async t => {
  const original = ApiClient.request;
  ApiClient.request = async (url, options) => {
    assert.equal(url, API.LOAD_CODE_ASSIST);
    assert.equal(options.body.mode, 'FULL_ELIGIBILITY_CHECK');
    assert.equal(options.accessToken, 'test-access');
    return { ineligibleTiers: [{ reasonCode: 'VALIDATION_REQUIRED' }] };
  };
  t.after(() => { ApiClient.request = original; });
  assert.equal((await new EligibilityService().check('test-access')).status, 'verificationRequired');
});
