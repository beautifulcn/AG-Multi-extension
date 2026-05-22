/**
 * Version Utilities
 *
 * Detects the installed Antigravity editor version.
 * Used to determine which token injection format to use.
 *
 * Minimum supported version: 1.16.5 (Unified State Sync format)
 */
export declare const MIN_SUPPORTED_VERSION = "1.16.5";
export interface AntigravityVersion {
    full: string;
    short: string;
}
/**
 * Attempts to detect the installed Antigravity version.
 * Strategy depends on the operating system.
 * Returns null if detection fails.
 */
export declare function getAntigravityVersion(): AntigravityVersion | null;
/**
 * Compares a version string against the minimum supported version.
 * Returns true if the version is >= MIN_SUPPORTED_VERSION (1.16.5).
 */
export declare function isVersionSupported(version: AntigravityVersion): boolean;
//# sourceMappingURL=version.utils.d.ts.map