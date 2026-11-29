"use strict";
/**
 * Path Utilities
 *
 * Provides cross-platform path resolution for Antigravity's internal directories.
 * Ensures the extension works identically on Windows, macOS, and Linux.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.PathUtils = void 0;
const os = __importStar(require("os"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class PathUtils {
    /**
     * Gets the root data directory for Antigravity based on the OS.
     * Automatically detects between the legacy "Antigravity" and new "Antigravity IDE" directories.
     *
     * - Windows: %APPDATA%\Antigravity [IDE]
     * - macOS: ~/Library/Application Support/Antigravity [IDE]
     * - Linux: ~/.config/Antigravity [IDE]
     */
    static getAntigravityDataPath(globalStoragePath) {
        // The extension context identifies the running IDE's actual user-data
        // directory, including portable installs, custom directories and profiles.
        if (globalStoragePath) {
            let current = path.resolve(globalStoragePath);
            while (path.dirname(current) !== current) {
                if (path.basename(current).toLowerCase() === 'user')
                    return path.dirname(current);
                current = path.dirname(current);
            }
            throw new Error('Cannot resolve Antigravity user data from extension storage.');
        }
        const platform = os.platform();
        const homeDir = os.homedir();
        const names = ['Antigravity IDE', 'Antigravity'];
        let baseConfigPath = '';
        switch (platform) {
            case 'win32':
                baseConfigPath = process.env.APPDATA || path.join(homeDir, 'AppData', 'Roaming');
                break;
            case 'darwin':
                baseConfigPath = path.join(homeDir, 'Library', 'Application Support');
                break;
            case 'linux':
                baseConfigPath = process.env.XDG_CONFIG_HOME || path.join(homeDir, '.config');
                break;
            default:
                throw new Error(`Unsupported operating system: ${platform}`);
        }
        // Return the first path that actually exists
        for (const name of names) {
            const fullPath = path.join(baseConfigPath, name);
            if (fs.existsSync(fullPath)) {
                return fullPath;
            }
        }
        // Default to the new name if neither exists
        return path.join(baseConfigPath, 'Antigravity IDE');
    }
    /**
     * Gets the path to the SQLite state database where Antigravity stores OAuth tokens.
     */
    static getVscdbPath(globalStoragePath) {
        return path.join(this.getAntigravityDataPath(globalStoragePath), 'User', 'globalStorage', 'state.vscdb');
    }
    static getProfileVscdbPath(globalStoragePath) {
        return globalStoragePath ? path.join(path.dirname(globalStoragePath), 'state.vscdb') : this.getVscdbPath();
    }
    /**
     * Checks if a path is absolute, if not resolves it against the extension root.
     */
    static resolveExtensionPath(extensionPath, relativePath) {
        if (path.isAbsolute(relativePath)) {
            return relativePath;
        }
        return path.join(extensionPath, relativePath);
    }
    /**
     * Gets the path to storage.json where Antigravity stores telemetry fingerprints.
     * This file sits alongside state.vscdb in the globalStorage directory.
     */
    static getStorageJsonPath(globalStoragePath) {
        return path.join(this.getAntigravityDataPath(globalStoragePath), 'storage.json');
    }
}
exports.PathUtils = PathUtils;
//# sourceMappingURL=path.utils.js.map