import { ModelBalance } from '../../core/domain/models/account.model';

/** Shared quota windows are authoritative over the legacy per-model quotaInfo. */
export type ModelQuotaBalance = ModelBalance;

export interface ModelCatalogEntry {
  quotaInfo?: { remainingFraction?: number; resetTime?: string };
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
  groups?: Array<{ displayName?: string; buckets?: QuotaBucket[] }>;
  /** Older responses expose the buckets without groups. */
  buckets?: QuotaBucket[];
}

export interface ModelQuotaResult {
  balances: Record<string, ModelQuotaBalance>;
  hasError: boolean;
}

type ModelFamily = '3p' | 'gemini';

function modelFamily(modelId: string): ModelFamily | undefined {
  if (/^(claude|gpt)(?:[-_]|$)/i.test(modelId)) {return '3p';}
  if (/^gemini(?:[-_]|$)/i.test(modelId)) {return 'gemini';}
  return undefined;
}

function bucketFamily(bucket: QuotaBucket): ModelFamily | undefined {
  if (/^3p(?:[-_]|$)/i.test(bucket?.bucketId ?? '')) {return '3p';}
  if (/^gemini(?:[-_]|$)/i.test(bucket?.bucketId ?? '')) {return 'gemini';}
  return undefined;
}

function familyBuckets(summary: UserQuotaSummary | undefined, family: ModelFamily): QuotaBucket[] {
  const buckets = (Array.isArray(summary?.buckets) ? summary.buckets : []).filter(bucket => bucketFamily(bucket) === family);
  for (const group of Array.isArray(summary?.groups) ? summary.groups : []) {
    if (!group || !Array.isArray(group.buckets)) {continue;}
    const nameMatches = family === '3p' ? /claude|gpt/i.test(group.displayName ?? '') : /gemini/i.test(group.displayName ?? '');
    if (!nameMatches && !group.buckets.some(bucket => bucketFamily(bucket) === family)) {continue;}
    buckets.push(...group.buckets.filter(bucket => !bucketFamily(bucket) || bucketFamily(bucket) === family));
  }
  return buckets;
}

function fraction(value: unknown): number | undefined {
  if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) {return undefined;}
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 1 ? number : undefined;
}

function resetTime(value: unknown): string | undefined {
  return typeof value === 'string' && Number.isFinite(Date.parse(value)) ? value : undefined;
}

function effectiveQuota(buckets: QuotaBucket[]): ModelQuotaBalance | undefined {
  let selected: { fraction: number; resetTime?: string } | undefined;
  for (const bucket of buckets) {
    if (!bucket || bucket.disabled) {continue;}
    const remaining = fraction(bucket.remainingFraction);
    // remaining is a protobuf oneof: absent or amount-only does not mean 100%.
    if (remaining === undefined) {continue;}
    const reset = resetTime(bucket.resetTime);
    if (!selected || remaining < selected.fraction || (remaining === selected.fraction
      && (reset ? Date.parse(reset) : 0) > (selected.resetTime ? Date.parse(selected.resetTime) : 0))) {
      selected = { fraction: remaining, resetTime: reset };
    }
  }
  return selected ? { value: Math.round(selected.fraction * 100), resetTime: selected.resetTime } : undefined;
}

export function mergeModelQuotas(models: Record<string, ModelCatalogEntry>, summary?: UserQuotaSummary): ModelQuotaResult {
  const result: ModelQuotaResult = { balances: {}, hasError: false };
  const groups = { '3p': familyBuckets(summary, '3p'), gemini: familyBuckets(summary, 'gemini') };
  const quotas = { '3p': effectiveQuota(groups['3p']), gemini: effectiveQuota(groups.gemini) };

  for (const [modelId, model] of Object.entries(models)) {
    if (!model || typeof model !== 'object') {continue;}
    const family = modelFamily(modelId);
    if (family && quotas[family]) {
      result.balances[modelId] = { ...quotas[family] };
    } else if (family === '3p' || (family && groups[family].length > 0)) {
      // The catalog can keep reporting 1 after shared Claude/GPT quota is exhausted.
      // Do not publish that synthetic 100% when the shared quota cannot be read.
      result.hasError = true;
    } else if (model.quotaInfo) {
      // Legacy proto3 model quotas omit remainingFraction when it is zero.
      const remaining = fraction(model.quotaInfo.remainingFraction ?? 0);
      if (remaining !== undefined) {
        result.balances[modelId] = { value: Math.round(remaining * 100), resetTime: resetTime(model.quotaInfo.resetTime) };
      }
    }
  }
  return result;
}
