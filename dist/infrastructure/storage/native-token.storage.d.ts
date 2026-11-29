import type { NativeCredentialStore } from './account-switch.types';
export declare function runCredentialCommand(executable: string, args: string[], input?: string): Promise<string>;
export declare class NativeTokenStorage implements NativeCredentialStore {
    private readonly service;
    private readonly account;
    private readonly platform;
    constructor(service?: string, account?: string, platform?: NodeJS.Platform);
    private windows;
    read(): Promise<string | undefined>;
    write(value: string): Promise<void>;
    remove(): Promise<void>;
}
//# sourceMappingURL=native-token.storage.d.ts.map