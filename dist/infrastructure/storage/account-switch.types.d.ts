import type { AccountTokens } from '../../core/domain/models/account.model';
export interface SwitchPayload {
    version: 1;
    operationId: string;
    email: string;
    tokens: AccountTokens;
    isGcpTos: boolean;
    dbPaths: string[];
    rows: Array<{
        key: string;
        value: string | null;
    }>;
    modernStoragePatch: Record<string, string>;
    nativeAuth: boolean;
    nativeTokenFile: string;
    storageJsonPath: string;
    storageJsonPatch?: Record<string, string>;
    executable: string;
    relaunchArgs: string[];
    resultPath: string;
    lockPath: string;
    processIds: Array<{
        pid: number;
        executable: string;
        started: string;
    }>;
}
export interface SwitchResult {
    operationId: string;
    email: string;
    phase: 'preparing' | 'waitingForExit' | 'injecting' | 'awaitingVerification' | 'verified' | 'failed';
    updatedAt: string;
    workerPid?: number;
    actualEmail?: string;
    error?: string;
    reasonCode?: string;
}
export interface NativeCredentialStore {
    read(): Promise<string | undefined>;
    write(value: string): Promise<void>;
    remove(): Promise<void>;
}
export interface ProcessIdentity {
    pid: number;
    parentPid: number;
    executable: string;
    started: string;
}
//# sourceMappingURL=account-switch.types.d.ts.map