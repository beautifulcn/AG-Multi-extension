/**
 * Path Utilities
 *
 * Provides cross-platform path resolution for Antigravity's internal directories.
 * Ensures the extension works identically on Windows, macOS, and Linux.
 */
export declare class PathUtils {
    /**
     * Gets the root data directory for Antigravity based on the OS.
     * Automatically detects between the legacy "Antigravity" and new "Antigravity IDE" directories.
     *
     * - Windows: %APPDATA%\Antigravity [IDE]
     * - macOS: ~/Library/Application Support/Antigravity [IDE]
     * - Linux: ~/.config/Antigravity [IDE]
     */
    static getAntigravityDataPath(globalStoragePath?: string): string;
    /**
     * Gets the path to the SQLite state database where Antigravity stores OAuth tokens.
     */
    static getVscdbPath(globalStoragePath?: string): string;
    static getProfileVscdbPath(globalStoragePath?: string): string;
    /**
     * Checks if a path is absolute, if not resolves it against the extension root.
     */
    static resolveExtensionPath(extensionPath: string, relativePath: string): string;
    /**
     * Gets the path to storage.json where Antigravity stores telemetry fingerprints.
     * This file sits alongside state.vscdb in the globalStorage directory.
     */
    static getStorageJsonPath(globalStoragePath?: string): string;
}
//# sourceMappingURL=path.utils.d.ts.map