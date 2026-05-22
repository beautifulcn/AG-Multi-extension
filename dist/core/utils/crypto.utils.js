"use strict";
/**
 * Crypto Utilities
 *
 * Provides robust AES-256-GCM encryption/decryption.
 *
 * Two modes:
 * 1. Machine-bound: Key derived from VS Code machine ID (for local storage).
 * 2. Password-based: Key derived from user password via PBKDF2 (for portable backups).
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
exports.CryptoUtils = void 0;
const crypto = __importStar(require("crypto"));
const vscode = __importStar(require("vscode"));
class CryptoUtils {
    static ALGORITHM = 'aes-256-gcm';
    static SALT = 'antigravity_hub_secure_salt_v1';
    static ITERATIONS = 100000;
    static KEY_LENGTH = 32; // 256 bits for AES-256
    /**
     * Derives a machine-specific encryption key.
     */
    static getEncryptionKey() {
        // vscode.env.machineId is unique per machine and OS installation
        const machineId = vscode.env.machineId;
        return crypto.pbkdf2Sync(machineId, this.SALT, this.ITERATIONS, this.KEY_LENGTH, 'sha256');
    }
    /**
     * Encrypts a plaintext string using AES-256-GCM.
     * @returns A colon-separated string: iv:authTag:encryptedData (hex encoded)
     */
    static encrypt(plaintext) {
        const iv = crypto.randomBytes(12); // Standard length for GCM
        const key = this.getEncryptionKey();
        const cipher = crypto.createCipheriv(this.ALGORITHM, key, iv);
        let encrypted = cipher.update(plaintext, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        const authTag = cipher.getAuthTag().toString('hex');
        return `${iv.toString('hex')}:${authTag}:${encrypted}`;
    }
    /**
     * Decrypts AES-256-GCM encrypted string.
     * @param encryptedData Must be in format iv:authTag:encryptedData
     */
    static decrypt(encryptedData) {
        const parts = encryptedData.split(':');
        if (parts.length !== 3) {
            throw new Error('Invalid encrypted data format. Expected iv:authTag:data');
        }
        const iv = Buffer.from(parts[0], 'hex');
        const authTag = Buffer.from(parts[1], 'hex');
        const encryptedText = parts[2];
        const key = this.getEncryptionKey();
        const decipher = crypto.createDecipheriv(this.ALGORITHM, key, iv);
        decipher.setAuthTag(authTag);
        let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    }
    // ─── Password-based Encryption (for portable backups) ─────────────────
    /**
     * Derives an encryption key from a user-supplied password using PBKDF2.
     * Uses a random salt which must be stored alongside the ciphertext.
     */
    static deriveKeyFromPassword(password, salt) {
        return crypto.pbkdf2Sync(password, salt, this.ITERATIONS, this.KEY_LENGTH, 'sha512');
    }
    /**
     * Encrypts plaintext using a user-supplied password (AES-256-GCM + PBKDF2).
     * @returns A colon-separated string: salt:iv:authTag:encryptedData (hex encoded)
     */
    static encryptWithPassword(plaintext, password) {
        const salt = crypto.randomBytes(32);
        const iv = crypto.randomBytes(12);
        const key = this.deriveKeyFromPassword(password, salt);
        const cipher = crypto.createCipheriv(this.ALGORITHM, key, iv);
        let encrypted = cipher.update(plaintext, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        const authTag = cipher.getAuthTag().toString('hex');
        return `${salt.toString('hex')}:${iv.toString('hex')}:${authTag}:${encrypted}`;
    }
    /**
     * Decrypts password-encrypted data (AES-256-GCM + PBKDF2).
     * @param encryptedData Must be in format salt:iv:authTag:encryptedData
     * @throws Error if password is wrong or data is corrupted
     */
    static decryptWithPassword(encryptedData, password) {
        const parts = encryptedData.split(':');
        if (parts.length !== 4) {
            throw new Error('Invalid encrypted backup format.');
        }
        const salt = Buffer.from(parts[0], 'hex');
        const iv = Buffer.from(parts[1], 'hex');
        const authTag = Buffer.from(parts[2], 'hex');
        const encryptedText = parts[3];
        const key = this.deriveKeyFromPassword(password, salt);
        const decipher = crypto.createDecipheriv(this.ALGORITHM, key, iv);
        decipher.setAuthTag(authTag);
        let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    }
}
exports.CryptoUtils = CryptoUtils;
//# sourceMappingURL=crypto.utils.js.map