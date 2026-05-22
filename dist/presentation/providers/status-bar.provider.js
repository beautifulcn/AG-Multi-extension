"use strict";
/**
 * Status Bar Provider
 *
 * Manages the VS Code status bar item for the extension.
 * Displays the currently active account and its credit balance.
 * Provides a quick click action to switch accounts.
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
exports.StatusBarProvider = void 0;
const vscode = __importStar(require("vscode"));
const i18n_service_1 = require("../../i18n/i18n.service");
const account_model_1 = require("../../core/domain/models/account.model");
class StatusBarProvider {
    accountRepo;
    accountService;
    statusBarItem;
    constructor(accountRepo, accountService) {
        this.accountRepo = accountRepo;
        this.accountService = accountService;
        // Create item aligned to the right, priority 100 (pushes it to the far right)
        this.statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
        this.statusBarItem.command = 'antigravity-hub.switchAccount';
        // Perform initial render
        this.update();
    }
    /**
     * Refreshes the status bar display based on the current active account.
     */
    async update() {
        const activeEmail = await this.accountService.getActiveAntigravityEmail();
        const i18n = i18n_service_1.I18nService.getInstance();
        if (activeEmail === undefined) {
            // Database read error, preserve current status bar state
            return;
        }
        if (!activeEmail) {
            this.statusBarItem.text = `$(account) ${i18n.t('statusBar.noAccount')}`;
            this.statusBarItem.tooltip = i18n.t('statusBar.tooltip');
            this.statusBarItem.backgroundColor = undefined;
            this.statusBarItem.show();
            return;
        }
        const activeAccount = await this.accountRepo.getAccount(activeEmail)
            // Fallback: case-insensitive search if exact match fails
            || (await this.accountRepo.getAllAccounts()).find(a => a.email.toLowerCase() === activeEmail.toLowerCase()) || null;
        if (!activeAccount) {
            this.statusBarItem.hide();
            return;
        }
        // Build the display text: e.g., 🔄 ahmed@gmail.com | 💰 150/100/20
        const displayName = activeAccount.alias || activeAccount.email.split('@')[0];
        // Apply the same filtering/exclusion pipeline used in the main UI
        const { models, credits } = this.filterBalances(activeAccount.balances);
        // Build short credits text for the status bar
        let creditsText = '?';
        if (models.length > 0 || credits.length > 0) {
            const allValues = [
                ...credits.map(c => c.value),
                ...models.map(m => m.value),
            ];
            creditsText = allValues.map(v => v.toLocaleString()).join('/');
        }
        this.statusBarItem.text = `$(hubot) ${displayName} | 💰 ${creditsText}`;
        // Build detailed tooltip with filtered models and credits
        let balancesTooltip = 'No balance data';
        if (models.length > 0 || credits.length > 0) {
            const lines = [];
            for (const c of credits) {
                lines.push(`💳 ${c.key}: ${c.value.toLocaleString()}`);
            }
            for (const m of models) {
                const resetInfo = m.resetTime ? ` (reset: ${new Date(m.resetTime).toLocaleDateString()})` : '';
                lines.push(`🤖 ${m.key}: ${m.value}%${resetInfo}`);
            }
            balancesTooltip = lines.join('\n');
        }
        this.statusBarItem.tooltip = `${activeAccount.email}\n${balancesTooltip}\n\n${i18n.t('statusBar.tooltip')}`;
        // Apply color coding based on health status
        if (activeAccount.status === account_model_1.AccountStatus.DEPLETED || activeAccount.status === account_model_1.AccountStatus.ERROR || activeAccount.status === account_model_1.AccountStatus.TOKEN_EXPIRED) {
            this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');
        }
        else if (activeAccount.status === account_model_1.AccountStatus.LOW_BALANCE) {
            this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        }
        else {
            this.statusBarItem.backgroundColor = undefined; // Use default VS Code theme color
        }
        this.statusBarItem.show();
    }
    /**
     * Applies the same filtering/merging pipeline used in the main webview UI.
     * This ensures the status bar tooltip shows only the same models visible in the extension panel.
     *
     * Pipeline phases:
     *   1. Separate credits (plain numbers) from models (objects with 'value')
     *   2. Exclude by prefix: chat*, tap*, tab*
     *   3. Exclude gemini-2.5
     *   4. Strip -low/-high suffixes and deduplicate
     *   5. Unconditional exclusion of "lite" models
     *   6. Keep original provider model names (no forced Claude merge)
     */
    filterBalances(balances) {
        if (!balances || Object.keys(balances).length === 0) {
            return { models: [], credits: [] };
        }
        const credits = [];
        const allModelEntries = [];
        // ── Phase 0: Collect and categorize ──
        for (const [k, rawV] of Object.entries(balances)) {
            if (!k)
                continue;
            const lowerKey = k.toLowerCase();
            if (typeof rawV === 'object' && rawV !== null && 'value' in rawV) {
                // Model entry (from fetchAvailableModels)
                allModelEntries.push({ key: k, lowerKey, value: rawV.value, resetTime: rawV.resetTime });
            }
            else {
                // Credit entry (plain number)
                const value = typeof rawV === 'number' ? rawV : Number(rawV);
                credits.push({ key: k, value });
            }
        }
        // ── Phase 1: Exclude by prefix (chat*, tap*, tab*) ──
        const afterPrefixFilter = allModelEntries.filter(m => !m.lowerKey.startsWith('chat')
            && !m.lowerKey.startsWith('tap')
            && !m.lowerKey.startsWith('tab'));
        // ── Phase 2: Exclude gemini-2.5 ──
        const afterGeminiFilter = afterPrefixFilter.filter(m => !m.lowerKey.includes('gemini-2.5'));
        // ── Phase 3: Strip -low/-high suffixes and deduplicate ──
        const baseKeyMap = new Map();
        for (const m of afterGeminiFilter) {
            const baseKey = m.lowerKey.replace(/-(?:low|high)$/, '');
            if (!baseKeyMap.has(baseKey)) {
                baseKeyMap.set(baseKey, { key: baseKey, value: m.value, resetTime: m.resetTime });
            }
        }
        // ── Phase 4: Unconditional exclusion of "lite" models ──
        const afterLiteFilter = new Map();
        for (const [baseKey, model] of baseKeyMap) {
            if (baseKey.match(/[-_\s]?lite$/i))
                continue;
            afterLiteFilter.set(baseKey, model);
        }
        // ── Phase 5: Keep original model keys after filtering ──
        const models = Array.from(afterLiteFilter.values());
        models.sort((a, b) => {
            const aCritical = a.value < 20;
            const bCritical = b.value < 20;
            if (aCritical && !bCritical)
                return 1;
            if (!aCritical && bCritical)
                return -1;
            if (a.value !== b.value)
                return b.value - a.value;
            return 0;
        });
        return { models, credits };
    }
    /**
     * Cleans up the UI element when the extension is deactivated.
     */
    dispose() {
        this.statusBarItem.dispose();
    }
}
exports.StatusBarProvider = StatusBarProvider;
//# sourceMappingURL=status-bar.provider.js.map