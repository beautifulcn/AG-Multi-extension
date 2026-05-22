"use strict";
/**
 * Secure JSON Database
 *
 * A generic file-based database that stores data securely encrypted on disk.
 * The file is saved directly in the Antigravity OS-specific configuration folder.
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
exports.SecureDatabase = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const crypto_utils_1 = require("../utils/crypto.utils");
const path_utils_1 = require("../utils/path.utils");
const logger_1 = require("../utils/logger");
class SecureDatabase {
    filename;
    defaultData;
    filePath;
    data = null;
    isLoaded = false;
    /**
     * @param filename The name of the file (e.g., 'helper_accounts.enc')
     * @param defaultData Default structure if the file doesn't exist
     */
    constructor(filename, defaultData) {
        this.filename = filename;
        this.defaultData = defaultData;
        const basePath = path_utils_1.PathUtils.getAntigravityDataPath();
        this.filePath = path.join(basePath, this.filename);
    }
    /**
     * Initializes the database, loading from disk.
     */
    load() {
        if (this.isLoaded && this.data) {
            return this.data;
        }
        try {
            if (!fs.existsSync(this.filePath)) {
                this.data = { ...this.defaultData };
                this.isLoaded = true;
                return this.data;
            }
            const encryptedContent = fs.readFileSync(this.filePath, 'utf8');
            const decryptedContent = crypto_utils_1.CryptoUtils.decrypt(encryptedContent);
            this.data = JSON.parse(decryptedContent);
            this.isLoaded = true;
            return this.data;
        }
        catch (error) {
            logger_1.Logger.getInstance().error(`Failed to load SecureDatabase from ${this.filePath}`, error);
            // Fallback to default data on corruption to prevent app crash
            this.data = { ...this.defaultData };
            this.isLoaded = true;
            return this.data;
        }
    }
    /**
     * Saves the current state of the database securely to disk.
     */
    save() {
        if (!this.data) {
            logger_1.Logger.getInstance().warn(`Attempted to save SecureDatabase before loading: ${this.filename}`);
            return;
        }
        try {
            // Ensure directory exists
            const dir = path.dirname(this.filePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            const jsonContent = JSON.stringify(this.data);
            const encryptedContent = crypto_utils_1.CryptoUtils.encrypt(jsonContent);
            // Write to a temporary file first, then rename for atomic save
            const tempPath = `${this.filePath}.tmp`;
            fs.writeFileSync(tempPath, encryptedContent, 'utf8');
            fs.renameSync(tempPath, this.filePath);
        }
        catch (error) {
            logger_1.Logger.getInstance().error(`Failed to save SecureDatabase to ${this.filePath}`, error);
            throw error;
        }
    }
    /**
     * Gets the current data object.
     */
    getData() {
        if (!this.isLoaded || !this.data) {
            return this.load();
        }
        return this.data;
    }
    /**
     * Updates the database with new partial data and saves it.
     */
    update(partialData) {
        const currentData = this.getData();
        this.data = { ...currentData, ...partialData };
        this.save();
    }
    /**
     * Overwrites the database entirely and saves it.
     */
    set(newData) {
        this.data = { ...newData };
        this.save();
    }
}
exports.SecureDatabase = SecureDatabase;
//# sourceMappingURL=secure-db.js.map