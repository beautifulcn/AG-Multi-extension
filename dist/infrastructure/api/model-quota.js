"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeModelQuotas = mergeModelQuotas;
function modelFamily(modelId) {
    if (/^(claude|gpt)(?:[-_]|$)/i.test(modelId)) {
        return '3p';
    }
    if (/^gemini(?:[-_]|$)/i.test(modelId)) {
        return 'gemini';
    }
    return undefined;
}
function bucketFamily(bucket) {
    if (/^3p(?:[-_]|$)/i.test(bucket?.bucketId ?? '')) {
        return '3p';
    }
    if (/^gemini(?:[-_]|$)/i.test(bucket?.bucketId ?? '')) {
        return 'gemini';
    }
    return undefined;
}
function familyBuckets(summary, family) {
    const buckets = (Array.isArray(summary?.buckets) ? summary.buckets : []).filter(bucket => bucketFamily(bucket) === family);
    for (const group of Array.isArray(summary?.groups) ? summary.groups : []) {
        if (!group || !Array.isArray(group.buckets)) {
            continue;
        }
        const nameMatches = family === '3p' ? /claude|gpt/i.test(group.displayName ?? '') : /gemini/i.test(group.displayName ?? '');
        if (!nameMatches && !group.buckets.some(bucket => bucketFamily(bucket) === family)) {
            continue;
        }
        buckets.push(...group.buckets.filter(bucket => !bucketFamily(bucket) || bucketFamily(bucket) === family));
    }
    return buckets;
}
function fraction(value) {
    if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) {
        return undefined;
    }
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 && number <= 1 ? number : undefined;
}
function resetTime(value) {
    return typeof value === 'string' && Number.isFinite(Date.parse(value)) ? value : undefined;
}
function effectiveQuota(buckets) {
    let selected;
    for (const bucket of buckets) {
        if (!bucket || bucket.disabled) {
            continue;
        }
        const remaining = fraction(bucket.remainingFraction);
        // remaining is a protobuf oneof: absent or amount-only does not mean 100%.
        if (remaining === undefined) {
            continue;
        }
        const reset = resetTime(bucket.resetTime);
        if (!selected || remaining < selected.fraction || (remaining === selected.fraction
            && (reset ? Date.parse(reset) : 0) > (selected.resetTime ? Date.parse(selected.resetTime) : 0))) {
            selected = { fraction: remaining, resetTime: reset };
        }
    }
    return selected ? { value: Math.round(selected.fraction * 100), resetTime: selected.resetTime } : undefined;
}
function mergeModelQuotas(models, summary) {
    const result = { balances: {}, hasError: false };
    const groups = { '3p': familyBuckets(summary, '3p'), gemini: familyBuckets(summary, 'gemini') };
    const quotas = { '3p': effectiveQuota(groups['3p']), gemini: effectiveQuota(groups.gemini) };
    for (const [modelId, model] of Object.entries(models)) {
        if (!model || typeof model !== 'object') {
            continue;
        }
        const family = modelFamily(modelId);
        if (family && quotas[family]) {
            result.balances[modelId] = { ...quotas[family] };
        }
        else if (family === '3p' || (family && groups[family].length > 0)) {
            // The catalog can keep reporting 1 after shared Claude/GPT quota is exhausted.
            // Do not publish that synthetic 100% when the shared quota cannot be read.
            result.hasError = true;
        }
        else if (model.quotaInfo) {
            // Legacy proto3 model quotas omit remainingFraction when it is zero.
            const remaining = fraction(model.quotaInfo.remainingFraction ?? 0);
            if (remaining !== undefined) {
                result.balances[modelId] = { value: Math.round(remaining * 100), resetTime: resetTime(model.quotaInfo.resetTime) };
            }
        }
    }
    return result;
}
//# sourceMappingURL=model-quota.js.map