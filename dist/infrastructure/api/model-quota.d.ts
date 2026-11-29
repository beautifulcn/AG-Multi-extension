/** Shared quota windows are authoritative over the legacy per-model quotaInfo. */
export interface ModelQuotaBalance {
    value: number;
    resetTime?: string;
}
export interface ModelCatalogEntry {
    quotaInfo?: {
        remainingFraction?: number;
        resetTime?: string;
    };
}
interface QuotaBucket {
    bucketId?: string;
    window?: string;
    remainingFraction?: number;
    remainingAmount?: number;
    disabled?: boolean;
    resetTime?: string;
}
export interface UserQuotaSummary {
    groups?: Array<{
        displayName?: string;
        buckets?: QuotaBucket[];
    }>;
    /** Older responses expose the buckets without groups. */
    buckets?: QuotaBucket[];
}
export interface ModelQuotaResult {
    balances: Record<string, ModelQuotaBalance>;
    hasError: boolean;
}
export declare function mergeModelQuotas(models: Record<string, ModelCatalogEntry>, summary?: UserQuotaSummary): ModelQuotaResult;
export {};
//# sourceMappingURL=model-quota.d.ts.map