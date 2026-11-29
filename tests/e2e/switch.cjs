/** Run in Antigravity's extension test host to exercise the installed command. */
const fs = require('node:fs');
const path = require('node:path');
const vscode = require('vscode');

exports.run = async function() {
  const directory = path.resolve(__dirname, '..', '..', '.verification');
  fs.mkdirSync(directory, { recursive: true });
  const settingsPath = path.join(directory, 'e2e-settings.json');
  const settings = fs.existsSync(settingsPath) ? JSON.parse(fs.readFileSync(settingsPath, 'utf8')) : {};
  const target = settings.email || process.env.AG_MULTI_TEST_EMAIL;
  if (!target) throw new Error('Set AG_MULTI_TEST_EMAIL to the saved account to verify.');
  const label = /^[a-z0-9-]+$/.test(settings.label || '') ? settings.label : 'account-switch';
  const log = value => fs.writeFileSync(path.join(directory, label + '-command.json'), JSON.stringify({ target, at: new Date().toISOString(), ...value }, null, 2));
  const extension = vscode.extensions.getExtension('freestar.ag-multi');
  if (!extension) throw new Error('AG Multi is not installed in the extension test host.');
  await extension.activate();
  log({ phase: 'activated', version: extension.packageJSON.version, extensionPath: extension.extensionPath });
  const pick = vscode.window.showQuickPick;
  const prompt = vscode.window.showInformationMessage;
  try {
    vscode.window.showQuickPick = async items => {
      const account = (await items).find(item => item.email?.toLowerCase() === target.toLowerCase());
      if (!account) throw new Error('The requested test account is not saved in AG Multi.');
      log({ phase: 'accountSelected', version: extension.packageJSON.version, selected: account.email });
      return account;
    };
    vscode.window.showInformationMessage = (message, options, ...items) => {
      if (options?.modal) return Promise.resolve(items[0]);
      return prompt.call(vscode.window, message, options, ...items);
    };
    log({ phase: 'commandStarted', version: extension.packageJSON.version });
    await vscode.commands.executeCommand('ag-multi.switchAccount');
    log({ phase: 'commandReturned', version: extension.packageJSON.version });
  } catch (error) {
    log({ phase: 'failed', error: error instanceof Error ? error.message : 'Unknown test failure' });
    throw error;
  } finally {
    vscode.window.showQuickPick = pick;
    vscode.window.showInformationMessage = prompt;
  }
};
