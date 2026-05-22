"use strict";
/**
 * Extension Configuration — Centralized configuration access
 *
 * Wraps VS Code's configuration API with typed accessors
 * for all Antigravity Account Manager settings.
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
exports.ExtensionConfig = void 0;
const vscode = __importStar(require("vscode"));
const CONFIG_SECTION = 'antigravityHub';
class ExtensionConfig {
    static instance;
    context = null;
    constructor() { }
    static getInstance() {
        if (!ExtensionConfig.instance) {
            ExtensionConfig.instance = new ExtensionConfig();
        }
        return ExtensionConfig.instance;
    }
    /**
     * Must be called once during activation with the extension context.
     */
    initialize(context) {
        this.context = context;
    }
    /**
     * Get the current display language code (e.g., 'en', 'ar')
     */
    getLanguage() {
        return this.getConfig().get('language', 'auto');
    }
    /**
     * Whether automatic balance refresh on panel open is enabled
     */
    isAutoRefreshEnabled() {
        return this.getConfig().get('autoRefreshEnabled', true);
    }
    /**
     * Get the refresh interval in minutes
     */
    getRefreshIntervalMinutes() {
        return this.getConfig().get('refreshIntervalMinutes', 15);
    }
    /**
     * Get the low credit warning threshold
     */
    getLowCreditThreshold() {
        return this.getConfig().get('lowCreditThreshold', 100);
    }
    /**
     * Get the extension context (for services that need it)
     */
    getContext() {
        if (!this.context) {
            throw new Error('ExtensionConfig not initialized. Call initialize() first.');
        }
        return this.context;
    }
    getConfig() {
        return vscode.workspace.getConfiguration(CONFIG_SECTION);
    }
}
exports.ExtensionConfig = ExtensionConfig;
//# sourceMappingURL=extension.config.js.map