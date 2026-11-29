export interface AccountEligibility {
    status: 'eligible' | 'verificationRequired' | 'ineligible' | 'unknown';
    reasonCode?: string;
    reason?: string;
    checkedAt: string;
}
export interface EligibilityResult extends AccountEligibility {
    verificationUrl?: string;
}
interface LoadCodeAssistEligibility {
    currentTier?: {
        id?: string;
    };
    paidTier?: {
        id?: string;
    };
    ineligibleTiers?: Array<{
        tierId?: string;
        reasonCode?: string;
        reasonMessage?: string;
        validationErrorMessage?: string;
        validationUrl?: string;
    }>;
}
export declare function isGoogleVerificationUrl(value: unknown): value is string;
export declare function parseEligibility(data: LoadCodeAssistEligibility): EligibilityResult;
export declare class EligibilityService {
    check(accessToken: string): Promise<EligibilityResult>;
}
export {};
//# sourceMappingURL=eligibility.service.d.ts.map