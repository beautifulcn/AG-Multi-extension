/**
 * Balance & API Service
 *
 * Interacts with Google's internal CloudCode/Antigravity APIs to extract
 * AI credit balances, plan types, and project metadata.
 * Implements a robust fallback strategy as these APIs are undocumented
 * and subject to occasional structure changes.
 */
import { AccountPlan } from '../../core/domain/models/account.model';
export interface BalanceResult {
    balances: Record<string, any>;
    plan: AccountPlan;
    projectId?: string;
    hasError: boolean;
}
export declare class BalanceService {
    /**
     * Orchestrates the fetching of credits and plan type for an account.
     * Executes multiple fallback strategies sequentially to guarantee reliability.
     */
    getBalanceInfo(accessToken: string, projectId?: string): Promise<BalanceResult>;
    private tryLoadCodeAssist;
    private tryFallbackLoadCodeAssist;
    private tryFetchAvailableModels;
    /**
     * Safely extracts credits, plan name, and project ID from the messy loadCodeAssist JSON response.
     */
    private parseCodeAssistData;
    /**
     * Maps Google's internal string names to our clean Domain Enums.
     */
    private parsePlanName;
}
//# sourceMappingURL=balance.service.d.ts.map