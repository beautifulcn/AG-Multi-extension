/**
 * Crypto Utilities
 *
 * Provides robust AES-256-GCM encryption/decryption.
 *
 * Two modes:
 * 1. Machine-bound: Key derived from VS Code machine ID (for local storage).
 * 2. Password-based: Key derived from user password via PBKDF2 (for portable backups).
 */
export declare class CryptoUtils {
    private static readonly ALGORITHM;
    private static readonly SALT;
    private static readonly ITERATIONS;
    private static readonly KEY_LENGTH;
    /**
     * Derives a machine-specific encryption key.
     */
    private static getEncryptionKey;
    /**
     * Encrypts a plaintext string using AES-256-GCM.
     * @returns A colon-separated string: iv:authTag:encryptedData (hex encoded)
     */
    static encrypt(plaintext: string): string;
    /**
     * Decrypts AES-256-GCM encrypted string.
     * @param encryptedData Must be in format iv:authTag:encryptedData
     */
    static decrypt(encryptedData: string): string;
    /**
     * Derives an encryption key from a user-supplied password using PBKDF2.
     * Uses a random salt which must be stored alongside the ciphertext.
     */
    private static deriveKeyFromPassword;
    /**
     * Encrypts plaintext using a user-supplied password (AES-256-GCM + PBKDF2).
     * @returns A colon-separated string: salt:iv:authTag:encryptedData (hex encoded)
     */
    static encryptWithPassword(plaintext: string, password: string): string;
    /**
     * Decrypts password-encrypted data (AES-256-GCM + PBKDF2).
     * @param encryptedData Must be in format salt:iv:authTag:encryptedData
     * @throws Error if password is wrong or data is corrupted
     */
    static decryptWithPassword(encryptedData: string, password: string): string;
}
//# sourceMappingURL=crypto.utils.d.ts.map