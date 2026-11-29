/**
 * Account Repository Implementation
 *
 * Concrete implementation of IAccountRepository.
 * Uses VS Code `globalState` for non-sensitive data,
 * and `SecretStorage` for OAuth tokens.
 */
import * as vscode from 'vscode';
import { IAccountRepository } from '../../core/domain/repositories/account.repository';
import { Account, AccountCreationData, AccountTokens, AccountSummary } from '../../core/domain/models/account.model';
import { DeviceProfile } from '../../core/domain/models/device-profile.model';
export declare class AccountRepositoryImpl implements IAccountRepository {
    private context;
    private readonly tokenOperations;
    constructor(context: vscode.ExtensionContext);
    getAllAccounts(): Promise<Account[]>;
    getAccount(email: string): Promise<Account | null>;
    saveAccount(data: AccountCreationData): Promise<Account>;
    removeAccount(email: string): Promise<void>;
    updateAccount(email: string, updates: Partial<Account>): Promise<void>;
    getActiveAccountEmail(): Promise<string | null>;
    setActiveAccount(email: string): Promise<void>;
    storeTokens(email: string, tokens: AccountTokens): Promise<void>;
    storeTokensIfUnchanged(email: string, tokens: AccountTokens, previous: AccountTokens): Promise<boolean>;
    private serializeTokens;
    private writeTokens;
    getTokens(email: string): Promise<AccountTokens | null>;
    private readTokens;
    getAccountSummaries(): Promise<AccountSummary[]>;
    private deviceProfileKey;
    storeDeviceProfile(email: string, profile: DeviceProfile): Promise<void>;
    getDeviceProfile(email: string): Promise<DeviceProfile | null>;
    getPreferredModel(): Promise<string | null>;
    setPreferredModel(modelKey: string): Promise<void>;
    getBalancesLastRefreshed(): Promise<number>;
    setBalancesLastRefreshed(timestampMs: number): Promise<void>;
}
//# sourceMappingURL=account.repository.impl.d.ts.map