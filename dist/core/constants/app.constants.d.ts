/**
 * Application Constants
 *
 * All magic strings, URLs, and fixed values are centralized here.
 * No hardcoded strings should appear outside this file.
 */
export declare const EXTENSION_ID = "ag-multi";
export declare const EXTENSION_DISPLAY_NAME = "AG Multi";
export declare const EXTENSION_PREFIX = "ag-multi";
export declare const OAUTH: {
    readonly CLIENT_ID: string;
    readonly CLIENT_SECRET: string;
    readonly REDIRECT_PATH: "/oauth-callback";
    readonly PORTS: readonly [8888, 8889, 8890, 8891, 8892];
    readonly SCOPES: readonly ["https://www.googleapis.com/auth/aicode", "https://www.googleapis.com/auth/cloud-platform", "https://www.googleapis.com/auth/userinfo.email", "https://www.googleapis.com/auth/userinfo.profile", "https://www.googleapis.com/auth/cclog", "https://www.googleapis.com/auth/experimentsandconfigs"];
    readonly AICODE_SCOPE: "https://www.googleapis.com/auth/aicode";
    readonly TOKEN_URL: "https://oauth2.googleapis.com/token";
    readonly TOKEN_INFO_URL: "https://oauth2.googleapis.com/tokeninfo";
    readonly AUTH_URL: "https://accounts.google.com/o/oauth2/v2/auth";
    readonly USERINFO_URL: "https://www.googleapis.com/oauth2/v2/userinfo";
};
export declare const API: {
    readonly LOAD_CODE_ASSIST: "https://cloudcode-pa.googleapis.com/v1internal:loadCodeAssist";
    readonly FETCH_CREDITS: "https://cloudcode-pa.googleapis.com/v1internal:fetchCredits";
    readonly DAILY_LOAD_CODE_ASSIST: "https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist";
    readonly QUOTA_SUMMARY_PATH: "/v1internal:retrieveUserQuotaSummary";
    readonly FETCH_MODELS_URLS: readonly ["https://daily-cloudcode-pa.sandbox.googleapis.com/v1internal:fetchAvailableModels", "https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels", "https://cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels"];
    readonly DEFAULT_VERSION: "1.22.2";
};
export declare const STORAGE_KEYS: {
    readonly ACCOUNTS_LIST: "antigravity.accounts.list";
    readonly ACTIVE_ACCOUNT: "antigravity.accounts.active";
    readonly ALIASES: "antigravity.accounts.aliases";
    readonly LAST_REFRESH: "antigravity.accounts.lastRefresh";
    readonly SETTINGS: "antigravity.settings";
    readonly PREFERRED_MODEL: "antigravity.settings.preferredModel";
    readonly BALANCES_LAST_REFRESHED: "antigravity.balances.lastRefreshedAt";
};
export declare const SECRET_KEYS: {
    readonly REFRESH_TOKEN: (email: string) => string;
    readonly ACCESS_TOKEN: (email: string) => string;
    readonly METADATA: (email: string) => string;
};
export declare const STATE_DB_KEYS: {
    readonly OAUTH_TOKEN: "antigravityUnifiedStateSync.oauthToken";
    readonly USER_STATUS: "antigravityUnifiedStateSync.userStatus";
    readonly ENTERPRISE_PREFS: "antigravityUnifiedStateSync.enterprisePreferences";
    readonly AUTH_STATUS: "antigravityAuthStatus";
    readonly ONBOARDING: "antigravityOnboarding";
    readonly LEGACY: "google.antigravity";
    readonly MODERN_STORAGE: "google.google-antigravity";
    readonly PROFILE_URL: "antigravity.profileUrl";
    readonly TELEMETRY_SERVICE_MACHINE_ID: "telemetry.serviceMachineId";
    readonly STORAGE_SERVICE_MACHINE_ID: "storage.serviceMachineId";
    readonly TELEMETRY_FIRST_SESSION_DATE: "telemetry.firstSessionDate";
    readonly TELEMETRY_LAST_SESSION_DATE: "telemetry.lastSessionDate";
    readonly TELEMETRY_CURRENT_SESSION_DATE: "telemetry.currentSessionDate";
    readonly ONBOARDING_JETSKI_USERNAME: "jetski.onboarding.lastLoginUsername";
    readonly ONBOARDING_JETSKI_GCP_TOS: "jetski.onboarding.lastLoginIsGcpTos";
    readonly ONBOARDING_JETSKI_STRATEGY: "jetski.onboarding.lastLoginStrategy";
    readonly ONBOARDING_AGY_USERNAME: "agy.onboarding.lastLoginUsername";
    readonly ONBOARDING_AGY_GCP_TOS: "agy.onboarding.lastLoginIsGcpTos";
};
export declare const NATIVE_AUTH: {
    readonly SERVICE: "gemini";
    readonly ACCOUNT: "antigravity";
    readonly WINDOWS_TARGET: "gemini:antigravity";
    readonly FALLBACK_FILE: "jetski-standalone-oauth-token";
    readonly AUTH_SYNC_KEY: "antigravity.authSync";
    readonly EXTENSION_IDS: readonly ["google.google-antigravity", "google.antigravity"];
    readonly SWITCH_DIRECTORY: "ag-multi-account-switch";
};
export declare const SENTINEL_KEYS: {
    readonly OAUTH_TOKEN: "oauthTokenInfoSentinelKey";
    readonly USER_STATUS: "userStatusSentinelKey";
    readonly ENTERPRISE_PROJECT: "enterpriseGcpProjectId";
};
export declare const DEFAULTS: {
    readonly REFRESH_INTERVAL_MS: number;
    readonly LOW_CREDIT_THRESHOLD: 100;
    readonly BUSY_TIMEOUT_MS: 3000;
    readonly MAX_RETRIES: 3;
    readonly RETRY_DELAY_MS: 150;
};
export declare const PERSONAL_EMAIL_DOMAINS: readonly ["@gmail.com", "@googlemail.com", "@outlook.com", "@hotmail.com", "@live.com", "@yahoo.com", "@icloud.com", "@me.com", "@aol.com", "@protonmail.com", "@proton.me", "@mail.com", "@yandex.com", "@zoho.com"];
export declare const STORAGE_JSON_KEYS: {
    readonly MACHINE_ID: "telemetry.machineId";
    readonly MAC_MACHINE_ID: "telemetry.macMachineId";
    readonly DEV_DEVICE_ID: "telemetry.devDeviceId";
    readonly SQM_ID: "telemetry.sqmId";
    readonly SERVICE_MACHINE_ID: "storage.serviceMachineId";
};
//# sourceMappingURL=app.constants.d.ts.map