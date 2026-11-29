export interface RuntimeIdentity {
    email: string | null;
    pid: number;
    status?: 'verificationRequired' | 'ineligible';
    error?: string;
}
export declare function isProcessAlive(pid: number): boolean;
export declare function getDaemonDirectories(): string[];
/** Read the account actually used by a live agy backend, not an injected UI cache. */
export declare function readRuntimeIdentity(directories?: string[]): Promise<RuntimeIdentity | undefined>;
//# sourceMappingURL=antigravity-runtime.d.ts.map