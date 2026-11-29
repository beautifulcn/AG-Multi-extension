/** Coordinate a complete account switch across agy's keyring and IDE storage. */
import * as vscode from 'vscode';
import type { Account, AccountTokens } from '../../core/domain/models/account.model';
import type { DeviceProfile } from '../../core/domain/models/device-profile.model';
export type SwitchStartResult = 'scheduled' | 'cancelled' | 'error' | 'authorizationRequired' | 'eligibilityRequired';
export declare class StateDbService {
    private readonly context?;
    private switching;
    constructor(context?: vscode.ExtensionContext | undefined);
    private get globalStoragePath();
    private usesNativeAuth;
    requiresAICodeScope(email: string): boolean;
    private getSwitchPaths;
    injectAccountState(account: Account, tokens: AccountTokens, deviceProfile?: DeviceProfile | null, requireConfirmation?: boolean): Promise<SwitchStartResult>;
    /** Only the live backend can establish the active account on Antigravity 2.x. */
    readCurrentAntigravityEmail(): Promise<string | null>;
    readCurrentEmailFromDb(): Promise<string | null>;
    /** Resume the result of a detached worker after a real application restart. */
    verifyPendingSwitch(options?: {
        timeoutMs?: number;
        pollIntervalMs?: number;
        stabilityMs?: number;
    }): Promise<boolean>;
    private findAntigravityExe;
}
//# sourceMappingURL=state-db.service.d.ts.map