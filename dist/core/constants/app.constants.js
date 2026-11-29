"use strict";
/**
 * Application Constants
 *
 * All magic strings, URLs, and fixed values are centralized here.
 * No hardcoded strings should appear outside this file.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.STORAGE_JSON_KEYS = exports.PERSONAL_EMAIL_DOMAINS = exports.DEFAULTS = exports.SENTINEL_KEYS = exports.NATIVE_AUTH = exports.STATE_DB_KEYS = exports.SECRET_KEYS = exports.STORAGE_KEYS = exports.API = exports.OAUTH = exports.EXTENSION_PREFIX = exports.EXTENSION_DISPLAY_NAME = exports.EXTENSION_ID = void 0;
// ── Extension Identity ──
exports.EXTENSION_ID = 'ag-multi';
exports.EXTENSION_DISPLAY_NAME = 'AG Multi';
exports.EXTENSION_PREFIX = 'ag-multi';
// ── OAuth Configuration ──
const AICODE_SCOPE = 'https://www.googleapis.com/auth/aicode';
exports.OAUTH = {
    CLIENT_ID: '1071006060591-tmhssin2h21lcre235vtolojh4g403ep' + '.apps.googleusercontent.com',
    CLIENT_SECRET: 'GOCSPX-K58' + 'FWR486LdLJ1mLB8sXC4z6qDAf',
    REDIRECT_PATH: '/oauth-callback',
    PORTS: [8888, 8889, 8890, 8891, 8892],
    SCOPES: [
        AICODE_SCOPE,
        'https://www.googleapis.com/auth/cloud-platform',
        'https://www.googleapis.com/auth/userinfo.email',
        'https://www.googleapis.com/auth/userinfo.profile',
        'https://www.googleapis.com/auth/cclog',
        'https://www.googleapis.com/auth/experimentsandconfigs',
    ],
    AICODE_SCOPE,
    TOKEN_URL: 'https://oauth2.googleapis.com/token',
    TOKEN_INFO_URL: 'https://oauth2.googleapis.com/tokeninfo',
    AUTH_URL: 'https://accounts.google.com/o/oauth2/v2/auth',
    USERINFO_URL: 'https://www.googleapis.com/oauth2/v2/userinfo',
};
// ── Antigravity Internal APIs ──
exports.API = {
    LOAD_CODE_ASSIST: 'https://cloudcode-pa.googleapis.com/v1internal:loadCodeAssist',
    FETCH_CREDITS: 'https://cloudcode-pa.googleapis.com/v1internal:fetchCredits',
    DAILY_LOAD_CODE_ASSIST: 'https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist',
    QUOTA_SUMMARY_PATH: '/v1internal:retrieveUserQuotaSummary',
    FETCH_MODELS_URLS: [
        'https://daily-cloudcode-pa.sandbox.googleapis.com/v1internal:fetchAvailableModels',
        'https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels',
        'https://cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels',
    ],
    DEFAULT_VERSION: '1.22.2',
};
// ── Storage Keys ──
exports.STORAGE_KEYS = {
    ACCOUNTS_LIST: 'antigravity.accounts.list',
    ACTIVE_ACCOUNT: 'antigravity.accounts.active',
    ALIASES: 'antigravity.accounts.aliases',
    LAST_REFRESH: 'antigravity.accounts.lastRefresh',
    SETTINGS: 'antigravity.settings',
    PREFERRED_MODEL: 'antigravity.settings.preferredModel',
    BALANCES_LAST_REFRESHED: 'antigravity.balances.lastRefreshedAt',
};
// ── Secret Storage Key Prefixes ──
exports.SECRET_KEYS = {
    REFRESH_TOKEN: (email) => `antigravity.account.${email}.refreshToken`,
    ACCESS_TOKEN: (email) => `antigravity.account.${email}.accessToken`,
    METADATA: (email) => `antigravity.account.${email}.metadata`,
};
// ── State Database Keys ──
exports.STATE_DB_KEYS = {
    OAUTH_TOKEN: 'antigravityUnifiedStateSync.oauthToken',
    USER_STATUS: 'antigravityUnifiedStateSync.userStatus',
    ENTERPRISE_PREFS: 'antigravityUnifiedStateSync.enterprisePreferences',
    AUTH_STATUS: 'antigravityAuthStatus',
    ONBOARDING: 'antigravityOnboarding',
    LEGACY: 'google.antigravity',
    MODERN_STORAGE: 'google.google-antigravity',
    PROFILE_URL: 'antigravity.profileUrl',
    TELEMETRY_SERVICE_MACHINE_ID: 'telemetry.serviceMachineId',
    STORAGE_SERVICE_MACHINE_ID: 'storage.serviceMachineId',
    TELEMETRY_FIRST_SESSION_DATE: 'telemetry.firstSessionDate',
    TELEMETRY_LAST_SESSION_DATE: 'telemetry.lastSessionDate',
    TELEMETRY_CURRENT_SESSION_DATE: 'telemetry.currentSessionDate',
    // Onboarding keys — written as top-level ItemTable rows AND inside antigravity-storage
    ONBOARDING_JETSKI_USERNAME: 'jetski.onboarding.lastLoginUsername',
    ONBOARDING_JETSKI_GCP_TOS: 'jetski.onboarding.lastLoginIsGcpTos',
    ONBOARDING_JETSKI_STRATEGY: 'jetski.onboarding.lastLoginStrategy',
    ONBOARDING_AGY_USERNAME: 'agy.onboarding.lastLoginUsername',
    ONBOARDING_AGY_GCP_TOS: 'agy.onboarding.lastLoginIsGcpTos',
};
// The agy backend uses go-keyring, independently of Electron SecretStorage.
exports.NATIVE_AUTH = {
    SERVICE: 'gemini',
    ACCOUNT: 'antigravity',
    WINDOWS_TARGET: 'gemini:antigravity',
    FALLBACK_FILE: 'jetski-standalone-oauth-token',
    AUTH_SYNC_KEY: 'antigravity.authSync',
    EXTENSION_IDS: ['google.google-antigravity', 'google.antigravity'],
    SWITCH_DIRECTORY: 'ag-multi-account-switch',
};
// ── Protobuf Sentinel Keys ──
exports.SENTINEL_KEYS = {
    OAUTH_TOKEN: 'oauthTokenInfoSentinelKey',
    USER_STATUS: 'userStatusSentinelKey',
    ENTERPRISE_PROJECT: 'enterpriseGcpProjectId',
};
// ── Defaults ──
exports.DEFAULTS = {
    REFRESH_INTERVAL_MS: 15 * 60 * 1000,
    LOW_CREDIT_THRESHOLD: 100,
    BUSY_TIMEOUT_MS: 3000,
    MAX_RETRIES: 3,
    RETRY_DELAY_MS: 150,
};
// ── Personal Email Domains (used to auto-detect is_gcp_tos) ──
exports.PERSONAL_EMAIL_DOMAINS = [
    '@gmail.com',
    '@googlemail.com',
    '@outlook.com',
    '@hotmail.com',
    '@live.com',
    '@yahoo.com',
    '@icloud.com',
    '@me.com',
    '@aol.com',
    '@protonmail.com',
    '@proton.me',
    '@mail.com',
    '@yandex.com',
    '@zoho.com',
];
// ── Storage.json Telemetry Keys ──
exports.STORAGE_JSON_KEYS = {
    MACHINE_ID: 'telemetry.machineId',
    MAC_MACHINE_ID: 'telemetry.macMachineId',
    DEV_DEVICE_ID: 'telemetry.devDeviceId',
    SQM_ID: 'telemetry.sqmId',
    SERVICE_MACHINE_ID: 'storage.serviceMachineId',
};
//# sourceMappingURL=app.constants.js.map