"use strict";
/**
 * Account Entity — Core domain model
 *
 * Represents a user's Antigravity/Google account.
 * This is a pure data model with no framework dependencies.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountStatus = exports.AccountPlan = void 0;
/** Account subscription plan types */
var AccountPlan;
(function (AccountPlan) {
    AccountPlan["FREE"] = "free";
    AccountPlan["PREMIUM"] = "premium";
    AccountPlan["ULTRA"] = "ultra";
    AccountPlan["UNKNOWN"] = "unknown";
})(AccountPlan || (exports.AccountPlan = AccountPlan = {}));
/** Account health/connection status */
var AccountStatus;
(function (AccountStatus) {
    AccountStatus["ACTIVE"] = "active";
    AccountStatus["LOW_BALANCE"] = "low_balance";
    AccountStatus["DEPLETED"] = "depleted";
    AccountStatus["TOKEN_EXPIRED"] = "token_expired";
    AccountStatus["ERROR"] = "error";
})(AccountStatus || (exports.AccountStatus = AccountStatus = {}));
//# sourceMappingURL=account.model.js.map