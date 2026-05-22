"use strict";
/**
 * Device Profile Model
 *
 * Represents a unique device fingerprint tied to each account.
 * Antigravity's server validates that the OAuth token matches the device fingerprint.
 * Each account gets its own unique profile to avoid cross-account detection.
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
exports.generateDeviceProfile = generateDeviceProfile;
exports.generatePlausibleFirstSessionDate = generatePlausibleFirstSessionDate;
const crypto = __importStar(require("crypto"));
/**
 * Generates a brand-new unique device fingerprint.
 * Called once per account during initial setup.
 */
function generateDeviceProfile() {
    return {
        machineId: `auth0|user_${crypto.randomBytes(16).toString('hex')}`,
        macMachineId: crypto.randomUUID(),
        devDeviceId: crypto.randomUUID(),
        sqmId: `{${crypto.randomUUID().toUpperCase()}}`,
        firstSessionDate: generatePlausibleFirstSessionDate(),
    };
}
/**
 * Generates a plausible "first session" date string for a new account.
 * Random date between 30 and 90 days in the past (UTC), formatted as
 * the HTTP date string Antigravity uses (e.g. "Tue, 21 Apr 2026 02:20:41 GMT").
 */
function generatePlausibleFirstSessionDate() {
    const now = Date.now();
    const minDaysAgo = 30;
    const maxDaysAgo = 90;
    const daysAgo = minDaysAgo + Math.floor(Math.random() * (maxDaysAgo - minDaysAgo + 1));
    const randomMs = Math.floor(Math.random() * 86400000); // random time within the day
    const date = new Date(now - daysAgo * 86400000 + randomMs);
    return date.toUTCString();
}
//# sourceMappingURL=device-profile.model.js.map