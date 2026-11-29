import type { SqlJsStatic } from 'sql.js';
import type { NativeCredentialStore, SwitchPayload } from './account-switch.types';
import { atomicWrite } from './account-switch.io';
export { atomicWrite, decryptPayload, encryptPayload, writeSwitchResult } from './account-switch.io';
export declare function createStoredToken(payload: Pick<SwitchPayload, 'email' | 'tokens' | 'isGcpTos'>): string;
/** Apply all authentication stores after shutdown, restoring them if any write fails. */
export declare function performSwitch(payload: SwitchPayload, dependencies?: {
    credentials?: NativeCredentialStore;
    write?: typeof atomicWrite;
    SQL?: SqlJsStatic;
}): Promise<void>;
export declare function relaunchAntigravity(payload: Pick<SwitchPayload, 'executable' | 'relaunchArgs'>): Promise<void>;
//# sourceMappingURL=inject-worker.d.ts.map