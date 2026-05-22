"use strict";
/**
 * Core Domain Barrel Export
 *
 * Re-exports all domain models and interfaces for clean imports.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountStatus = exports.AccountPlan = void 0;
// Models
var account_model_1 = require("./models/account.model");
Object.defineProperty(exports, "AccountPlan", { enumerable: true, get: function () { return account_model_1.AccountPlan; } });
Object.defineProperty(exports, "AccountStatus", { enumerable: true, get: function () { return account_model_1.AccountStatus; } });
//# sourceMappingURL=index.js.map