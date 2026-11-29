"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EligibilityService = void 0;
exports.isGoogleVerificationUrl = isGoogleVerificationUrl;
exports.parseEligibility = parseEligibility;
const api_client_1 = require("../../core/network/api.client");
const app_constants_1 = require("../../core/constants/app.constants");
function isGoogleVerificationUrl(value) {
    if (typeof value !== 'string') {
        return false;
    }
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password
            && ['accounts.google.com', 'myaccount.google.com'].includes(url.hostname);
    }
    catch {
        return false;
    }
}
function parseEligibility(data) {
    const checkedAt = new Date().toISOString();
    if (data.currentTier?.id || data.paidTier?.id) {
        return { status: 'eligible', checkedAt };
    }
    const tier = data.ineligibleTiers?.find(value => value.tierId === 'free-tier') ?? data.ineligibleTiers?.[0];
    if (tier) {
        return { status: tier.reasonCode === 'VALIDATION_REQUIRED' ? 'verificationRequired' : 'ineligible',
            reasonCode: tier.reasonCode, reason: tier.reasonMessage || tier.validationErrorMessage, checkedAt,
            verificationUrl: isGoogleVerificationUrl(tier.validationUrl) ? tier.validationUrl : undefined };
    }
    // Available tiers are signup choices; they do not prove an account is already eligible.
    return { status: 'unknown', checkedAt };
}
class EligibilityService {
    async check(accessToken) {
        const data = await api_client_1.ApiClient.request(app_constants_1.API.LOAD_CODE_ASSIST, {
            method: 'POST', accessToken,
            body: { metadata: { ideType: 'ANTIGRAVITY' }, mode: 'FULL_ELIGIBILITY_CHECK' },
        });
        return parseEligibility(data);
    }
}
exports.EligibilityService = EligibilityService;
//# sourceMappingURL=eligibility.service.js.map