/**
 * Logger — Centralized logging utility
 *
 * Uses VS Code's OutputChannel for extension logs.
 * Implements Singleton pattern for global access.
 */
export declare enum LogLevel {
    DEBUG = 0,
    INFO = 1,
    WARN = 2,
    ERROR = 3
}
export declare class Logger {
    private static instance;
    private outputChannel;
    private level;
    private constructor();
    static getInstance(): Logger;
    setLevel(level: LogLevel): void;
    debug(message: string, ...args: unknown[]): void;
    info(message: string, ...args: unknown[]): void;
    warn(message: string, ...args: unknown[]): void;
    error(message: string, ...args: unknown[]): void;
    /**
     * Show the output channel in the VS Code panel
     */
    show(): void;
    dispose(): void;
    private log;
}
//# sourceMappingURL=logger.d.ts.map