const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vscode = require('vscode');

exports.run = async function() {
  const output = path.resolve(__dirname, '../../.verification/authorization-check-303.json');
  const record = value => fs.writeFileSync(output, JSON.stringify({ at: new Date().toISOString(), ...value }, null, 2));
  const original = { pick: vscode.window.showQuickPick, info: vscode.window.showInformationMessage,
    error: vscode.window.showErrorMessage, warning: vscode.window.showWarningMessage, external: vscode.env.openExternal };
  let browserCalls = 0, prompts = [], errors = [], target;
  const blockBrowser = async () => { browserCalls++; throw new Error('Activation attempted to open a browser.'); };
  const cancelRestart = async (message, options) => { if (options?.modal) prompts.push(message); return undefined; };
  try {
    const extension = vscode.extensions.getExtension('freestar.ag-multi');
    assert.ok(extension);
    assert.equal(extension.packageJSON.version, '3.0.3');
    await extension.activate();
    vscode.env.openExternal = blockBrowser;
    vscode.window.showInformationMessage = cancelRestart;
    vscode.window.showErrorMessage = async message => { errors.push(message); return undefined; };
    vscode.window.showWarningMessage = async () => undefined;
    assert.equal(vscode.env.openExternal, blockBrowser);
    assert.equal(vscode.window.showInformationMessage, cancelRestart);
    record({ phase: 'inspecting', version: extension.packageJSON.version, extensionPath: extension.extensionPath });
    const authorizations = await vscode.commands.executeCommand('ag-multi.checkAuthorizations');
    assert.ok(Array.isArray(authorizations));
    assert.equal(authorizations.length, 4, 'The test must exercise all four saved accounts.');
    assert.ok(authorizations.every(account => account.hasSavedLogin), 'The isolated host must have access to the copied saved login records.');
    const activationChecks = [];
    vscode.window.showQuickPick = async items => (await items).find(item => item.email === target);
    for (const account of authorizations) {
      target = account.email;
      prompts = []; errors = []; browserCalls = 0;
      await vscode.commands.executeCommand('ag-multi.switchAccount');
      assert.equal(browserCalls, 0, target + ' activation must not open Google sign-in');
      if (account.status === 'ready') {
        assert.equal(prompts.length, 1, target + ' should reach one restart confirmation');
        assert.equal(errors.length, 0);
      }
      if (account.status === 'needsPermissions') assert.equal(prompts.length, 0);
      activationChecks.push({ email: target, status: account.status, restartConfirmations: prompts.length, browserCalls, errors });
    }
    record({ phase: 'passed', version: extension.packageJSON.version, authorizations, activationChecks });
  } catch (error) {
    record({ phase: 'failed', error: error instanceof Error ? error.message : String(error) });
    throw error;
  } finally {
    vscode.window.showQuickPick = original.pick;
    vscode.window.showInformationMessage = original.info;
    vscode.window.showErrorMessage = original.error;
    vscode.window.showWarningMessage = original.warning;
    vscode.env.openExternal = original.external;
  }
};
