/**
 * Device Profile Model
 *
 * Represents a unique device fingerprint tied to each account.
 * Antigravity's server validates that the OAuth token matches the device fingerprint.
 * Each account gets its own unique profile to avoid cross-account detection.
 */
export interface DeviceProfile {
    /** Format: "auth0|user_<32 hex chars>" */
    machineId: string;
    /** Random UUID (lowercase) */
    macMachineId: string;
    /** UUID v4 standard */
    devDeviceId: string;
    /** UUID uppercase in braces: "{XXXXXXXX-XXXX-...}" */
    sqmId: string;
    /** Unique "first session" date per account to prevent session date correlation */
    firstSessionDate: string;
}
/**
 * Generates a brand-new unique device fingerprint.
 * Called once per account during initial setup.
 */
export declare function generateDeviceProfile(): DeviceProfile;
/**
 * Generates a plausible "first session" date string for a new account.
 * Random date between 30 and 90 days in the past (UTC), formatted as
 * the HTTP date string Antigravity uses (e.g. "Tue, 21 Apr 2026 02:20:41 GMT").
 */
export declare function generatePlausibleFirstSessionDate(): string;
//# sourceMappingURL=device-profile.model.d.ts.map