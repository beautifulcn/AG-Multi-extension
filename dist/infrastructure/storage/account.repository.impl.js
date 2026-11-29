"use strict";
/**
 * Account Repository Implementation
 *
 * Concrete implementation of IAccountRepository.
 * Uses VS Code `globalState` for non-sensitive data,
 * and `SecretStorage` for OAuth tokens.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountRepositoryImpl = void 0;
const app_constants_1 = require("../../core/constants/app.constants");
const logger_1 = require("../../core/utils/logger");
class AccountRepositoryImpl {
    context;
    tokenOperations = new Map();
    constructor(context) {
        this.context = context;
    }
    async getAllAccounts() {
        const accounts = this.context.globalState.get(app_constants_1.STORAGE_KEYS.ACCOUNTS_LIST, []);
        return accounts;
    }
    async getAccount(email) {
        const accounts = await this.getAllAccounts();
        return accounts.find(a => a.email === email) || null;
    }
    async saveAccount(data) {
        const accounts = await this.getAllAccounts();
        // Check if exists
        const existingIndex = accounts.findIndex(a => a.email === data.email);
        // Map Creation Data to Domain Model
        const newAccount = {
            email: data.email,
            name: data.name,
            avatarUrl: data.avatarUrl,
            projectId: data.projectId,
            plan: 'unknown', // Will be updated later by API
            status: 'active',
            balances: {},
            addedAt: new Date().toISOString(),
            isActive: false,
            hasDeviceProfile: false,
        };
        if (existingIndex >= 0) {
            // Keep existing data (like alias), update core info
            accounts[existingIndex] = { ...accounts[existingIndex], ...newAccount, addedAt: accounts[existingIndex].addedAt };
        }
        else {
            accounts.push(newAccount);
        }
        await this.context.globalState.update(app_constants_1.STORAGE_KEYS.ACCOUNTS_LIST, accounts);
        // Save tokens securely
        await this.storeTokens(data.email, {
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            expiresAt: data.expiresAt,
            scopes: data.scopes
        });
        logger_1.Logger.getInstance().info(`Account saved/updated: ${data.email}`);
        return newAccount;
    }
    async removeAccount(email) {
        const accounts = await this.getAllAccounts();
        const filtered = accounts.filter(a => a.email !== email);
        await this.context.globalState.update(app_constants_1.STORAGE_KEYS.ACCOUNTS_LIST, filtered);
        // Remove tokens securely
        await this.serializeTokens(email, async () => {
            await this.context.secrets.delete(app_constants_1.SECRET_KEYS.REFRESH_TOKEN(email));
            await this.context.secrets.delete(app_constants_1.SECRET_KEYS.ACCESS_TOKEN(email));
            await this.context.secrets.delete(app_constants_1.SECRET_KEYS.METADATA(email));
        });
        logger_1.Logger.getInstance().info(`Account removed: ${email}`);
    }
    async updateAccount(email, updates) {
        const accounts = await this.getAllAccounts();
        const index = accounts.findIndex(a => a.email === email);
        if (index >= 0) {
            accounts[index] = { ...accounts[index], ...updates };
            await this.context.globalState.update(app_constants_1.STORAGE_KEYS.ACCOUNTS_LIST, accounts);
        }
    }
    async getActiveAccountEmail() {
        return this.context.globalState.get(app_constants_1.STORAGE_KEYS.ACTIVE_ACCOUNT, null);
    }
    async setActiveAccount(email) {
        const accounts = await this.getAllAccounts();
        // Deactivate all, activate the target
        const updatedAccounts = accounts.map(a => ({
            ...a,
            isActive: a.email === email
        }));
        await this.context.globalState.update(app_constants_1.STORAGE_KEYS.ACCOUNTS_LIST, updatedAccounts);
        await this.context.globalState.update(app_constants_1.STORAGE_KEYS.ACTIVE_ACCOUNT, email);
        logger_1.Logger.getInstance().info(`Active account set to: ${email}`);
    }
    async storeTokens(email, tokens) {
        await this.serializeTokens(email, () => this.writeTokens(email, tokens));
    }
    async storeTokensIfUnchanged(email, tokens, previous) {
        return this.serializeTokens(email, async () => {
            const current = await this.readTokens(email);
            if (!current || current.refreshToken !== previous.refreshToken || current.accessToken !== previous.accessToken || current.expiresAt !== previous.expiresAt
                || JSON.stringify(current.scopes) !== JSON.stringify(previous.scopes)) {
                return false;
            }
            await this.writeTokens(email, tokens);
            return true;
        });
    }
    async serializeTokens(email, operation) {
        const preceding = this.tokenOperations.get(email) ?? Promise.resolve();
        const pending = preceding.catch(() => { }).then(operation);
        this.tokenOperations.set(email, pending);
        try {
            return await pending;
        }
        finally {
            if (this.tokenOperations.get(email) === pending) {
                this.tokenOperations.delete(email);
            }
        }
    }
    async writeTokens(email, tokens) {
        await this.context.secrets.store(app_constants_1.SECRET_KEYS.REFRESH_TOKEN(email), tokens.refreshToken);
        await this.context.secrets.store(app_constants_1.SECRET_KEYS.ACCESS_TOKEN(email), tokens.accessToken);
        // Expiration metadata
        await this.context.secrets.store(app_constants_1.SECRET_KEYS.METADATA(email), JSON.stringify({ expiresAt: tokens.expiresAt, scopes: tokens.scopes }));
    }
    async getTokens(email) {
        return this.serializeTokens(email, () => this.readTokens(email));
    }
    async readTokens(email) {
        try {
            const refreshToken = await this.context.secrets.get(app_constants_1.SECRET_KEYS.REFRESH_TOKEN(email));
            const accessToken = await this.context.secrets.get(app_constants_1.SECRET_KEYS.ACCESS_TOKEN(email));
            const metaStr = await this.context.secrets.get(app_constants_1.SECRET_KEYS.METADATA(email));
            if (!refreshToken || !accessToken)
                return null;
            const meta = metaStr ? JSON.parse(metaStr) : { expiresAt: 0 };
            return {
                refreshToken,
                accessToken,
                expiresAt: meta.expiresAt,
                scopes: Array.isArray(meta.scopes) ? meta.scopes.filter((scope) => typeof scope === 'string') : undefined
            };
        }
        catch (e) {
            logger_1.Logger.getInstance().error(`Failed to retrieve tokens for ${email}`, e);
            return null;
        }
    }
    async getAccountSummaries() {
        const accounts = await this.getAllAccounts();
        return accounts.map(a => ({
            email: a.email,
            displayName: a.alias || a.name || a.email,
            avatarUrl: a.avatarUrl,
            balances: a.balances,
            status: a.status,
            eligibility: a.eligibility,
            isActive: a.isActive
        }));
    }
    // ── Device Profile Storage (SecretStorage) ──────────────────────────────────
    deviceProfileKey(email) {
        return `antigravity.account.${email}.deviceProfile`;
    }
    async storeDeviceProfile(email, profile) {
        await this.context.secrets.store(this.deviceProfileKey(email), JSON.stringify(profile));
        // Mark account as having a device profile
        await this.updateAccount(email, { hasDeviceProfile: true });
        logger_1.Logger.getInstance().info(`Device profile stored securely for: ${email}`);
    }
    async getDeviceProfile(email) {
        try {
            const raw = await this.context.secrets.get(this.deviceProfileKey(email));
            if (!raw)
                return null;
            return JSON.parse(raw);
        }
        catch (e) {
            logger_1.Logger.getInstance().error(`Failed to retrieve device profile for ${email}`, e);
            return null;
        }
    }
    // ── Preferred Model Setting ─────────────────────────────────────────────────
    async getPreferredModel() {
        return this.context.globalState.get(app_constants_1.STORAGE_KEYS.PREFERRED_MODEL, null);
    }
    async setPreferredModel(modelKey) {
        await this.context.globalState.update(app_constants_1.STORAGE_KEYS.PREFERRED_MODEL, modelKey);
        logger_1.Logger.getInstance().info(`Preferred model set to: ${modelKey || '(none)'}`);
    }
    // ── Global Balance Refresh Timestamp ────────────────────────────────────────
    async getBalancesLastRefreshed() {
        return this.context.globalState.get(app_constants_1.STORAGE_KEYS.BALANCES_LAST_REFRESHED, 0);
    }
    async setBalancesLastRefreshed(timestampMs) {
        await this.context.globalState.update(app_constants_1.STORAGE_KEYS.BALANCES_LAST_REFRESHED, timestampMs);
    }
}
exports.AccountRepositoryImpl = AccountRepositoryImpl;
//# sourceMappingURL=account.repository.impl.js.map