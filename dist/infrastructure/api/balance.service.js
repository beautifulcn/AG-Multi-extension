"use strict";
/**
 * Balance & API Service
 *
 * Interacts with Google's internal CloudCode/Antigravity APIs to extract
 * AI credit balances, plan types, and project metadata.
 * Implements a robust fallback strategy as these APIs are undocumented
 * and subject to occasional structure changes.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceService = void 0;
const api_client_1 = require("../../core/network/api.client");
const app_constants_1 = require("../../core/constants/app.constants");
const logger_1 = require("../../core/utils/logger");
const account_model_1 = require("../../core/domain/models/account.model");
const model_quota_1 = require("./model-quota");
class BalanceService {
    /**
     * Orchestrates the fetching of credits and plan type for an account.
     * Executes multiple fallback strategies sequentially to guarantee reliability.
     */
    async getBalanceInfo(accessToken, projectId) {
        const result = {
            balances: {},
            plan: account_model_1.AccountPlan.UNKNOWN,
            projectId,
            hasError: false
        };
        try {
            // Strategy 1: Try Primary loadCodeAssist (Usually has all info)
            logger_1.Logger.getInstance().debug('Attempting primary loadCodeAssist...');
            const codeAssist = await this.tryLoadCodeAssist(accessToken);
            if (codeAssist) {
                result.plan = this.parsePlanName(codeAssist.planName);
                result.projectId = codeAssist.projectId || result.projectId;
                if (codeAssist.balances && Object.keys(codeAssist.balances).length > 0) {
                    result.balances = codeAssist.balances;
                }
            }
            // Strategy 2: Absolute fallback - try daily environment loadCodeAssist
            if (Object.keys(result.balances).length === 0) {
                logger_1.Logger.getInstance().debug('Attempting fallback daily loadCodeAssist...');
                const fallbackCodeAssist = await this.tryFallbackLoadCodeAssist(accessToken);
                if (fallbackCodeAssist) {
                    if (result.plan === account_model_1.AccountPlan.UNKNOWN) {
                        result.plan = this.parsePlanName(fallbackCodeAssist.planName);
                    }
                    if (!result.projectId) {
                        result.projectId = fallbackCodeAssist.projectId;
                    }
                    if (fallbackCodeAssist.balances && Object.keys(fallbackCodeAssist.balances).length > 0) {
                        result.balances = fallbackCodeAssist.balances;
                    }
                }
            }
            // Strategy 4: Fetch Available Models (Model percentages)
            logger_1.Logger.getInstance().debug('Attempting to fetch available models...');
            const modelQuotas = await this.tryFetchAvailableModels(accessToken, result.projectId);
            result.hasError = modelQuotas.hasError;
            if (Object.keys(modelQuotas.balances).length > 0) {
                result.balances = { ...result.balances, ...modelQuotas.balances };
            }
            // Final Check
            if (Object.keys(result.balances).length === 0) {
                logger_1.Logger.getInstance().warn('Could not extract credit balances from any API endpoints.');
                result.hasError = true;
            }
            else {
                logger_1.Logger.getInstance().info(`Final balances retrieved: ${JSON.stringify(result.balances)}`);
            }
        }
        catch (error) {
            logger_1.Logger.getInstance().error('Critical failure in getBalanceInfo', error);
            result.hasError = true;
        }
        return result;
    }
    // ─── Internal Strategies & Parsers ──────────────────────────────────────────
    async tryLoadCodeAssist(accessToken) {
        try {
            const data = await api_client_1.ApiClient.request(app_constants_1.API.LOAD_CODE_ASSIST, {
                method: 'POST',
                body: { metadata: { ideType: 'ANTIGRAVITY' } },
                accessToken
            });
            const parsedData = this.parseCodeAssistData(data);
            if (parsedData && parsedData.balances) {
                for (const [modelName, balance] of Object.entries(parsedData.balances)) {
                    logger_1.Logger.getInstance().debug(`[tryLoadCodeAssist] Model: ${modelName}, Remaining Balance: ${balance}`);
                }
            }
            return parsedData;
        }
        catch (e) {
            logger_1.Logger.getInstance().debug('Primary loadCodeAssist failed or returned 404');
            return null;
        }
    }
    async tryFallbackLoadCodeAssist(accessToken) {
        try {
            // Note the difference in body payload structure for the daily API
            const data = await api_client_1.ApiClient.request(app_constants_1.API.DAILY_LOAD_CODE_ASSIST, {
                method: 'POST',
                body: {
                    metadata: {
                        ide_type: 'ANTIGRAVITY',
                        ide_version: app_constants_1.API.DEFAULT_VERSION,
                        ide_name: 'antigravity'
                    }
                },
                accessToken
            });
            return this.parseCodeAssistData(data);
        }
        catch (e) {
            logger_1.Logger.getInstance().debug('Fallback loadCodeAssist failed');
            return null;
        }
    }
    async tryFetchAvailableModels(accessToken, projectId) {
        const body = projectId ? { project: projectId } : {};
        for (const url of app_constants_1.API.FETCH_MODELS_URLS) {
            try {
                logger_1.Logger.getInstance().debug(`Attempting fetchAvailableModels at ${url}...`);
                const data = await api_client_1.ApiClient.request(url, {
                    method: 'POST',
                    body,
                    accessToken
                });
                if (data?.models && Object.keys(data.models).length > 0) {
                    let summary;
                    // Quotas vary by backend. Pair this request with the catalog backend,
                    // rather than accepting a different environment's default 100%.
                    const summaryUrl = new URL(app_constants_1.API.QUOTA_SUMMARY_PATH, url).toString();
                    if (projectId) {
                        try {
                            summary = await api_client_1.ApiClient.request(summaryUrl, { method: 'POST', body, accessToken });
                        }
                        catch {
                            logger_1.Logger.getInstance().warn(`Could not fetch shared model quotas from ${summaryUrl}.`);
                        }
                    }
                    const quotas = (0, model_quota_1.mergeModelQuotas)(data.models, summary);
                    if (Object.keys(quotas.balances).length > 0 || quotas.hasError) {
                        logger_1.Logger.getInstance().info(`Fetched model quotas from ${url}; shared quota sync ${quotas.hasError ? 'incomplete' : 'complete'}.`);
                        return quotas;
                    }
                }
            }
            catch (e) {
                logger_1.Logger.getInstance().debug(`Failed to fetch models from ${url}`);
            }
        }
        return { balances: {}, hasError: true };
    }
    /**
     * Safely extracts credits, plan name, and project ID from the messy loadCodeAssist JSON response.
     */
    parseCodeAssistData(data) {
        if (!data)
            return null;
        const balances = {};
        let planName;
        // Extract from paidTier if available
        if (data.paidTier) {
            planName = data.paidTier.name;
            const creditArray = data.paidTier.availableCredits;
            if (Array.isArray(creditArray) && creditArray.length > 0) {
                // Dynamically extract all available credits
                creditArray.forEach((c) => {
                    // Attempt to find a suitable name/key
                    const name = (c.creditType || c.modelName || c.modelId || c.id || c.name || 'default').toString().toLowerCase();
                    // Attempt to find the amount
                    let amountStr = c.creditAmount;
                    if (amountStr === undefined)
                        amountStr = c.amount || c.remaining || c.credits;
                    // If omitted by Protobuf, it means the value is 0
                    if (amountStr === undefined)
                        amountStr = 0;
                    const amount = parseInt(amountStr.toString(), 10);
                    if (!isNaN(amount)) {
                        balances[name] = amount;
                    }
                });
            }
        }
        // Fallback to currentTier for plan name
        if (!planName && data.currentTier) {
            planName = data.currentTier.name;
        }
        return {
            balances: Object.keys(balances).length > 0 ? balances : undefined,
            planName,
            projectId: data.cloudaicompanionProject
        };
    }
    /**
     * Maps Google's internal string names to our clean Domain Enums.
     */
    parsePlanName(name) {
        if (!name)
            return account_model_1.AccountPlan.UNKNOWN;
        const lower = name.toLowerCase();
        if (lower.includes('ultra'))
            return account_model_1.AccountPlan.ULTRA;
        if (lower.includes('premium'))
            return account_model_1.AccountPlan.PREMIUM;
        if (lower.includes('free') || lower.includes('standard'))
            return account_model_1.AccountPlan.FREE;
        return account_model_1.AccountPlan.UNKNOWN;
    }
}
exports.BalanceService = BalanceService;
//# sourceMappingURL=balance.service.js.map