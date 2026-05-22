"use strict";
/**
 * AG Multi — VS Code Extension Entry Point
 *
 * This is the main activation/deactivation entry for the extension.
 * It follows the Composition Root pattern: all dependencies are wired here
 * and injected into the appropriate layers.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const logger_1 = require("./core/utils/logger");
const i18n_service_1 = require("./i18n/i18n.service");
const extension_config_1 = require("./core/config/extension.config");
const auth_service_1 = require("./infrastructure/auth/auth.service");
const balance_service_1 = require("./infrastructure/api/balance.service");
const account_repository_impl_1 = require("./infrastructure/storage/account.repository.impl");
const state_db_service_1 = require("./infrastructure/storage/state-db.service");
const account_service_1 = require("./features/accounts/account.service");
const status_bar_provider_1 = require("./presentation/providers/status-bar.provider");
const accounts_webview_provider_1 = require("./presentation/providers/accounts-webview.provider");
/**
 * Called when the extension is activated.
 * Responsible for:
 * - Initializing core services (Logger, I18n, Config)
 * - Registering commands
 * - Setting up the sidebar webview
 * - Initializing the status bar
 */
function activate(context) {
    const logger = logger_1.Logger.getInstance();
    logger.info('AG Multi is activating...');
    // ── Initialize Configuration ──
    const config = extension_config_1.ExtensionConfig.getInstance();
    config.initialize(context);
    // ── Initialize i18n ──
    const i18n = i18n_service_1.I18nService.getInstance();
    const updateLanguage = () => {
        let language = config.getLanguage();
        if (language === 'auto') {
            const editorLang = vscode.env.language.toLowerCase();
            if (editorLang.startsWith('zh')) {
                language = 'zh-CN';
            }
            else {
                language = 'en';
            }
        }
        i18n.setLocale(language);
        logger.info(`Language set to: ${language} (configured: ${config.getLanguage()})`);
    };
    updateLanguage();
    // ── Register Commands ──
    const commands = registerCommands(context, i18n);
    context.subscriptions.push(...commands);
    // ── Listen for configuration changes ──
    context.subscriptions.push(vscode.workspace.onDidChangeConfiguration((e) => {
        if (e.affectsConfiguration('agMulti.language')) {
            updateLanguage();
        }
    }));
    logger.info('AG Multi activated successfully.');
}
/**
 * Called when the extension is deactivated.
 * Clean up resources here.
 */
function deactivate() {
    const logger = logger_1.Logger.getInstance();
    logger.info('AG Multi deactivated.');
}
/**
 * Register all extension commands.
 * Each command delegates to the appropriate use case / controller.
 */
function registerCommands(context, i18n) {
    const authService = new auth_service_1.AuthService();
    const balanceService = new balance_service_1.BalanceService();
    const accountRepo = new account_repository_impl_1.AccountRepositoryImpl(context);
    const stateDbService = new state_db_service_1.StateDbService(context);
    const accountService = new account_service_1.AccountService(authService, balanceService, accountRepo, stateDbService);
    const disposables = [];
    // Initialize UI Providers
    const statusBarProvider = new status_bar_provider_1.StatusBarProvider(accountRepo, accountService);
    disposables.push(statusBarProvider);
    const accountsProvider = new accounts_webview_provider_1.AccountsWebviewProvider(context.extensionUri, accountRepo, accountService);
    disposables.push(vscode.window.registerWebviewViewProvider(accounts_webview_provider_1.AccountsWebviewProvider.viewType, accountsProvider));
    // Listen for account state changes to update UI
    disposables.push(accountService.onAccountsChanged(() => {
        statusBarProvider.update();
    }));
    // No longer syncing on startup, webview detects it dynamically on render.
    disposables.push(vscode.commands.registerCommand('ag-multi.openPanel', () => {
        // Focus the webview panel in the sidebar
        vscode.commands.executeCommand('ag-multi.accountsView.focus');
    }));
    disposables.push(vscode.commands.registerCommand('ag-multi.addAccount', async () => {
        await accountService.addAccountWorkflow();
    }));
    disposables.push(vscode.commands.registerCommand('ag-multi.switchAccount', async () => {
        // Temporary quick pick until UI is built
        const accounts = await accountRepo.getAccountSummaries();
        if (accounts.length === 0) {
            vscode.window.showWarningMessage(i18n.t('extension.noAccountsToSwitch'));
            return;
        }
        // Dynamically detect the active account from Antigravity's state.vscdb
        const activeEmail = await accountService.getActiveAntigravityEmail();
        const activeEmailLower = activeEmail?.toLowerCase() ?? null;
        const items = accounts.map(a => {
            const isActive = activeEmailLower !== null && a.email.toLowerCase() === activeEmailLower;
            let creditsStr = '?';
            if (a.balances && Object.keys(a.balances).length > 0) {
                creditsStr = Object.values(a.balances).join('/');
            }
            return {
                label: `${isActive ? '✅ ' : ''}${a.displayName}`,
                description: `${creditsStr} Credits`,
                email: a.email
            };
        });
        const picked = await vscode.window.showQuickPick(items, {
            placeHolder: i18n.t('extension.selectAccountToSwitch')
        });
        if (picked) {
            await accountService.switchAccountWorkflow(picked.email);
        }
    }));
    disposables.push(vscode.commands.registerCommand('ag-multi.refreshBalances', async () => {
        await accountService.refreshBalancesWorkflow(true);
    }));
    disposables.push(vscode.commands.registerCommand('ag-multi.setLanguage', async () => {
        const languages = [
            { label: i18n.t('webview.languageAuto'), description: 'auto' },
            ...i18n.getAvailableLocales().map((locale) => ({
                label: locale.name,
                description: locale.code,
            }))
        ];
        const picked = await vscode.window.showQuickPick(languages, {
            placeHolder: i18n.t('commands.setLanguage.placeholder'),
        });
        if (picked) {
            const extConfig = vscode.workspace.getConfiguration('agMulti');
            await extConfig.update('language', picked.description, vscode.ConfigurationTarget.Global);
            vscode.commands.executeCommand('ag-multi.openPanel'); // trigger webview focus to reflect changes if possible
        }
    }));
    return disposables;
}
//# sourceMappingURL=extension.js.map