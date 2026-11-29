import type { SwitchPayload, SwitchResult } from './account-switch.types';
export declare function encryptPayload(payload: SwitchPayload): {
    encrypted: Buffer;
    key: Buffer;
};
export declare function decryptPayload(encrypted: Buffer, key: Buffer): SwitchPayload;
export declare function atomicWrite(file: string, data: Buffer | string): Promise<void>;
export declare function writeSwitchResult(payload: Pick<SwitchPayload, 'operationId' | 'email' | 'resultPath'>, phase: SwitchResult['phase'], extra?: Partial<SwitchResult>): Promise<void>;
//# sourceMappingURL=account-switch.io.d.ts.map