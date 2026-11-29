import { ApiClient } from '../../core/network/api.client';
import { API } from '../../core/constants/app.constants';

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
  currentTier?: { id?: string };
  paidTier?: { id?: string };
  ineligibleTiers?: Array<{ tierId?: string; reasonCode?: string; reasonMessage?: string; validationErrorMessage?: string; validationUrl?: string }>;
}

export function isGoogleVerificationUrl(value: unknown): value is string {
  if (typeof value !== 'string') {return false;}
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password
      && ['accounts.google.com', 'myaccount.google.com'].includes(url.hostname);
  } catch { return false; }
}

export function parseEligibility(data: LoadCodeAssistEligibility): EligibilityResult {
  const checkedAt = new Date().toISOString();
  if (data.currentTier?.id || data.paidTier?.id) {return { status: 'eligible', checkedAt };}
  const tier = data.ineligibleTiers?.find(value => value.tierId === 'free-tier') ?? data.ineligibleTiers?.[0];
  if (tier) {
    return { status: tier.reasonCode === 'VALIDATION_REQUIRED' ? 'verificationRequired' : 'ineligible',
      reasonCode: tier.reasonCode, reason: tier.reasonMessage || tier.validationErrorMessage, checkedAt,
      verificationUrl: isGoogleVerificationUrl(tier.validationUrl) ? tier.validationUrl : undefined };
  }
  // Available tiers are signup choices; they do not prove an account is already eligible.
  return { status: 'unknown', checkedAt };
}

export class EligibilityService {
  async check(accessToken: string): Promise<EligibilityResult> {
    const data = await ApiClient.request<LoadCodeAssistEligibility>(API.LOAD_CODE_ASSIST, {
      method: 'POST', accessToken,
      body: { metadata: { ideType: 'ANTIGRAVITY' }, mode: 'FULL_ELIGIBILITY_CHECK' },
    });
    return parseEligibility(data);
  }
}
