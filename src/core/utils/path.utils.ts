/**
 * Path Utilities
 * 
 * Provides cross-platform path resolution for Antigravity's internal directories.
 * Ensures the extension works identically on Windows, macOS, and Linux.
 */

import * as os from 'os';
import * as path from 'path';
import * as fs from 'fs';

export class PathUtils {
  /**
   * Gets the root data directory for Antigravity based on the OS.
   * Automatically detects between the legacy "Antigravity" and new "Antigravity IDE" directories.
   *
   * - Windows: %APPDATA%\Antigravity [IDE]
   * - macOS: ~/Library/Application Support/Antigravity [IDE]
   * - Linux: ~/.config/Antigravity [IDE]
   */
  static getAntigravityDataPath(globalStoragePath?: string): string {
    // The extension context identifies the running IDE's actual user-data
    // directory, including portable installs, custom directories and profiles.
    if (globalStoragePath) {
      let current = path.resolve(globalStoragePath);
      while (path.dirname(current) !== current) {
        if (path.basename(current).toLowerCase() === 'user') {return path.dirname(current);}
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
  static getVscdbPath(globalStoragePath?: string): string {
    return path.join(this.getAntigravityDataPath(globalStoragePath), 'User', 'globalStorage', 'state.vscdb');
  }

  static getProfileVscdbPath(globalStoragePath?: string): string {
    return globalStoragePath ? path.join(path.dirname(globalStoragePath), 'state.vscdb') : this.getVscdbPath();
  }

  /**
   * Checks if a path is absolute, if not resolves it against the extension root.
   */
  static resolveExtensionPath(extensionPath: string, relativePath: string): string {
    if (path.isAbsolute(relativePath)) {
      return relativePath;
    }
    return path.join(extensionPath, relativePath);
  }

  /**
   * Gets the path to storage.json where Antigravity stores telemetry fingerprints.
   * This file sits alongside state.vscdb in the globalStorage directory.
   */
  static getStorageJsonPath(globalStoragePath?: string): string {
    return path.join(this.getAntigravityDataPath(globalStoragePath), 'storage.json');
  }
}
