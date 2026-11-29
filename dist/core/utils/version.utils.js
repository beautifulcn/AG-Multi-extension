"use strict";
/**
 * Version Utilities
 *
 * Detects the installed Antigravity editor version.
 * Used to determine which token injection format to use.
 *
 * Minimum supported version: 1.16.5 (Unified State Sync format)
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
exports.MIN_SUPPORTED_VERSION = void 0;
exports.getAntigravityVersion = getAntigravityVersion;
exports.isVersionSupported = isVersionSupported;
const os = __importStar(require("os"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const child_process_1 = require("child_process");
const logger_1 = require("../utils/logger");
exports.MIN_SUPPORTED_VERSION = '1.16.5';
/**
 * Attempts to detect the installed Antigravity version.
 * Strategy depends on the operating system.
 * Returns null if detection fails.
 */
function getAntigravityVersion() {
    try {
        const platform = os.platform();
        if (platform === 'win32') {
            return detectVersionWindows();
        }
        else if (platform === 'darwin') {
            return detectVersionMacOS();
        }
        else {
            return detectVersionLinux();
        }
    }
    catch (e) {
        logger_1.Logger.getInstance().warn('Failed to detect Antigravity version', e);
        return null;
    }
}
/**
 * Compares a version string against the minimum supported version.
 * Returns true if the version is >= MIN_SUPPORTED_VERSION (1.16.5).
 */
function isVersionSupported(version) {
    return compareVersions(version.short, exports.MIN_SUPPORTED_VERSION) >= 0;
}
/**
 * Semantic version comparison.
 * Returns: -1 (a < b), 0 (a == b), 1 (a > b)
 */
function compareVersions(a, b) {
    const partsA = a.split('.').map(Number);
    const partsB = b.split('.').map(Number);
    const maxLen = Math.max(partsA.length, partsB.length);
    for (let i = 0; i < maxLen; i++) {
        const numA = partsA[i] || 0;
        const numB = partsB[i] || 0;
        if (numA > numB)
            return 1;
        if (numA < numB)
            return -1;
    }
    return 0;
}
// ─── Platform-Specific Detection ────────────────────────────────────────────
function detectVersionWindows() {
    // Try to find Antigravity executable and read its FileVersion via PowerShell
    const possiblePaths = [
        path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Antigravity IDE', 'Antigravity IDE.exe'),
        path.join(process.env.PROGRAMFILES || '', 'Antigravity IDE', 'Antigravity IDE.exe'),
        path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Antigravity IDE', 'Antigravity.exe'),
        path.join(process.env.PROGRAMFILES || '', 'Antigravity IDE', 'Antigravity.exe'),
        path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Antigravity', 'Antigravity.exe'),
        path.join(process.env.PROGRAMFILES || '', 'Antigravity', 'Antigravity.exe'),
    ];
    for (const drive of ['C:', 'D:', 'E:', 'F:']) {
        possiblePaths.push(path.join(drive, 'Program Files', 'Antigravity IDE', 'Antigravity IDE.exe'));
        possiblePaths.push(path.join(drive, 'Program Files', 'Antigravity IDE', 'Antigravity.exe'));
        possiblePaths.push(path.join(drive, 'Program Files', 'Antigravity', 'Antigravity.exe'));
    }
    for (const exePath of possiblePaths) {
        if (fs.existsSync(exePath)) {
            try {
                const output = (0, child_process_1.execSync)(`powershell -NoProfile -Command "(Get-Item '${exePath}').VersionInfo.FileVersion"`, { encoding: 'utf-8', timeout: 5000 }).trim();
                if (output && /^\d+\.\d+/.test(output)) {
                    return { full: output, short: extractShortVersion(output) };
                }
            }
            catch (e) {
                logger_1.Logger.getInstance().debug(`Failed to read version from ${exePath}`);
            }
        }
    }
    return null;
}
function detectVersionMacOS() {
    const possiblePaths = [
        '/Applications/Antigravity IDE.app/Contents/Info.plist',
        '/Applications/Antigravity.app/Contents/Info.plist',
    ];
    for (const plistPath of possiblePaths) {
        if (fs.existsSync(plistPath)) {
            try {
                const output = (0, child_process_1.execSync)(`/usr/libexec/PlistBuddy -c "Print :CFBundleShortVersionString" "${plistPath}"`, { encoding: 'utf-8', timeout: 5000 }).trim();
                if (output && /^\d+\.\d+/.test(output)) {
                    return { full: output, short: extractShortVersion(output) };
                }
            }
            catch (e) {
                logger_1.Logger.getInstance().debug(`Failed to read version from ${plistPath}`);
            }
        }
    }
    return null;
}
function detectVersionLinux() {
    // Try command line --version
    const binaryNames = ['antigravity-ide', 'Antigravity IDE', 'antigravity', 'Antigravity'];
    for (const name of binaryNames) {
        try {
            // Escape spaces for shell if necessary
            const escapedName = name.includes(' ') ? `"${name}"` : name;
            const output = (0, child_process_1.execSync)(`${escapedName} --version 2>/dev/null`, {
                encoding: 'utf-8',
                timeout: 5000,
            }).trim();
            // Extract version number from output like "Antigravity 1.22.2"
            const match = output.match(/(\d+\.\d+\.\d+)/);
            if (match) {
                return { full: output, short: match[1] };
            }
        }
        catch (e) {
            // Binary not found or not in PATH, try next
        }
    }
    return null;
}
function extractShortVersion(fullVersion) {
    const match = fullVersion.match(/(\d+\.\d+\.\d+)/);
    return match ? match[1] : fullVersion;
}
//# sourceMappingURL=version.utils.js.map