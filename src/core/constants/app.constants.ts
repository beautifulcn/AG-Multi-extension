/**
 * Application Constants
 *
 * All magic strings, URLs, and fixed values are centralized here.
 * No hardcoded strings should appear outside this file.
 */

// ── Extension Identity ──
export const EXTENSION_ID = 'ag-multi';
export const EXTENSION_DISPLAY_NAME = 'AG Multi';
export const EXTENSION_PREFIX = 'ag-multi';

// ── OAuth Configuration ──
const AICODE_SCOPE = 'https://www.googleapis.com/auth/aicode';
export const OAUTH = {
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
} as const;

// ── Antigravity Internal APIs ──
export const API = {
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
} as const;

// ── Storage Keys ──
export const STORAGE_KEYS = {
  ACCOUNTS_LIST: 'antigravity.accounts.list',
  ACTIVE_ACCOUNT: 'antigravity.accounts.active',
  ALIASES: 'antigravity.accounts.aliases',
  LAST_REFRESH: 'antigravity.accounts.lastRefresh',
  SETTINGS: 'antigravity.settings',
  PREFERRED_MODEL: 'antigravity.settings.preferredModel',
  BALANCES_LAST_REFRESHED: 'antigravity.balances.lastRefreshedAt',
} as const;

// ── Secret Storage Key Prefixes ──
export const SECRET_KEYS = {
  REFRESH_TOKEN: (email: string) => `antigravity.account.${email}.refreshToken`,
  ACCESS_TOKEN: (email: string) => `antigravity.account.${email}.accessToken`,
  METADATA: (email: string) => `antigravity.account.${email}.metadata`,
} as const;

// ── State Database Keys ──
export const STATE_DB_KEYS = {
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
} as const;

// The agy backend uses go-keyring, independently of Electron SecretStorage.
export const NATIVE_AUTH = {
  SERVICE: 'gemini',
  ACCOUNT: 'antigravity',
  WINDOWS_TARGET: 'gemini:antigravity',
  FALLBACK_FILE: 'jetski-standalone-oauth-token',
  AUTH_SYNC_KEY: 'antigravity.authSync',
  EXTENSION_IDS: ['google.google-antigravity', 'google.antigravity'],
  SWITCH_DIRECTORY: 'ag-multi-account-switch',
} as const;

// ── Protobuf Sentinel Keys ──
export const SENTINEL_KEYS = {
  OAUTH_TOKEN: 'oauthTokenInfoSentinelKey',
  USER_STATUS: 'userStatusSentinelKey',
  ENTERPRISE_PROJECT: 'enterpriseGcpProjectId',
} as const;

// ── Defaults ──
export const DEFAULTS = {
  REFRESH_INTERVAL_MS: 15 * 60 * 1000,
  LOW_CREDIT_THRESHOLD: 100,
  BUSY_TIMEOUT_MS: 3000,
  MAX_RETRIES: 3,
  RETRY_DELAY_MS: 150,
} as const;

// ── Personal Email Domains (used to auto-detect is_gcp_tos) ──
export const PERSONAL_EMAIL_DOMAINS = [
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
] as const;

// ── Storage.json Telemetry Keys ──
export const STORAGE_JSON_KEYS = {
  MACHINE_ID: 'telemetry.machineId',
  MAC_MACHINE_ID: 'telemetry.macMachineId',
  DEV_DEVICE_ID: 'telemetry.devDeviceId',
  SQM_ID: 'telemetry.sqmId',
  SERVICE_MACHINE_ID: 'storage.serviceMachineId',
} as const;
