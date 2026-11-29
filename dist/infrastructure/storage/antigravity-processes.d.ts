import type { ProcessIdentity, SwitchPayload } from './account-switch.types';
export declare function listProcesses(): ProcessIdentity[];
export declare function captureAntigravityProcesses(executable: string, snapshot?: ProcessIdentity[]): ProcessIdentity[];
export declare function sameProcess(current: ProcessIdentity, recorded: SwitchPayload['processIds'][number]): boolean;
export declare function waitForAntigravityExit(payload: SwitchPayload, dependencies?: {
    snapshot?: () => ProcessIdentity[];
    stop?: (pid: number) => void;
    sleep?: (ms: number) => Promise<void>;
    timeoutMs?: number;
    log?: (text: string) => void;
}): Promise<void>;
//# sourceMappingURL=antigravity-processes.d.ts.map