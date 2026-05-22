/**
 * I18n Service — Internationalization Engine
 *
 * Provides a scalable localization system that:
 * - Loads locale files dynamically
 * - Supports nested key access (dot notation)
 * - Supports parameter interpolation {{param}}
 * - Falls back gracefully to the key itself if translation missing
 * - Allows adding new locales at runtime
 *
 * Architecture:
 * - Locale files are plain JSON objects stored in /i18n/locales/
 * - Adding a new language = adding a new JSON file + registering it
 * - No if/else or switch statements in UI code — just call i18n.t('key')
 */
/** Describes a registered locale */
export interface LocaleInfo {
    /** ISO language code (e.g., 'en', 'zh-CN') */
    code: string;
    /** Human-readable name (e.g., 'English', '简体中文') */
    name: string;
    /** Text direction */
    dir: 'ltr' | 'rtl';
}
/** Flat or nested translation dictionary */
interface TranslationDict {
    [key: string]: string | TranslationDict;
}
export declare class I18nService {
    private static instance;
    /** Currently active locale code */
    private currentLocale;
    /** Registry: code → { info, translations } */
    private locales;
    /** Flattened cache for fast lookups: code → { 'a.b.c': 'value' } */
    private flatCache;
    private constructor();
    static getInstance(): I18nService;
    /**
     * Set the active locale.
     * Falls back to 'en' if the requested locale is not registered.
     */
    setLocale(code: string): void;
    /**
     * Get the current locale code.
     */
    getLocale(): string;
    /**
     * Get the current locale info (name, direction, etc.)
     */
    getLocaleInfo(): LocaleInfo;
    /**
     * Get all registered locales.
     */
    getAvailableLocales(): LocaleInfo[];
    /**
     * Translate a key with optional parameter interpolation.
     *
     * @param key - Dot-notation key (e.g., 'accounts.addButton.label')
     * @param params - Optional parameters for interpolation (e.g., { count: 5 })
     * @returns Translated string, or the key itself if not found
     *
     * @example
     * i18n.t('accounts.balance', { amount: '1850' })
     * // If translation is "Credits: {{amount}}" → returns "Credits: 1850"
     */
    t(key: string, params?: Record<string, string | number>): string;
    /**
     * Register a new locale at runtime.
     * This is the extension point for adding new languages.
     *
     * @param info - Locale metadata
     * @param translations - Translation dictionary (can be nested)
     */
    registerLocale(info: LocaleInfo, translations: TranslationDict): void;
    /**
     * Check if a text direction is RTL for the current locale.
     */
    isRtl(): boolean;
    /**
     * Get flattened translations for a locale, using cache.
     */
    private getFlatTranslations;
    /**
     * Flatten a nested object to dot-notation keys.
     * { a: { b: 'hello' } } → { 'a.b': 'hello' }
     */
    private flattenObject;
    /**
     * Register built-in locales (English + Chinese).
     */
    private registerBuiltInLocales;
}
export {};
//# sourceMappingURL=i18n.service.d.ts.map