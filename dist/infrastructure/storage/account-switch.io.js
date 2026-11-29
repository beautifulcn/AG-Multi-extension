"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.encryptPayload = encryptPayload;
exports.decryptPayload = decryptPayload;
exports.atomicWrite = atomicWrite;
exports.writeSwitchResult = writeSwitchResult;
const fs = __importStar(require("fs"));
const crypto = __importStar(require("crypto"));
function encryptPayload(payload) {
    const key = crypto.randomBytes(32);
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    const body = Buffer.concat([cipher.update(JSON.stringify(payload), 'utf8'), cipher.final()]);
    return { key, encrypted: Buffer.concat([iv, cipher.getAuthTag(), body]) };
}
function decryptPayload(encrypted, key) {
    const cipher = crypto.createDecipheriv('aes-256-gcm', key, encrypted.subarray(0, 12));
    cipher.setAuthTag(encrypted.subarray(12, 28));
    return JSON.parse(Buffer.concat([cipher.update(encrypted.subarray(28)), cipher.final()]).toString('utf8'));
}
async function atomicWrite(file, data) {
    const temporary = `${file}.ag-multi-${crypto.randomUUID()}.tmp`;
    try {
        const fd = fs.openSync(temporary, 'wx', 0o600);
        try {
            fs.writeFileSync(fd, data);
            fs.fsyncSync(fd);
        }
        finally {
            fs.closeSync(fd);
        }
        for (let attempt = 0;; attempt++) {
            try {
                fs.renameSync(temporary, file);
                break;
            }
            catch (error) {
                if (attempt >= 7 || !['EBUSY', 'EPERM', 'EACCES'].includes(error.code ?? '')) {
                    throw error;
                }
                await new Promise(resolve => setTimeout(resolve, 250));
            }
        }
    }
    finally {
        if (fs.existsSync(temporary)) {
            fs.unlinkSync(temporary);
        }
    }
}
async function writeSwitchResult(payload, phase, extra = {}) {
    const result = { operationId: payload.operationId, email: payload.email, phase, updatedAt: new Date().toISOString(), ...extra };
    await atomicWrite(payload.resultPath, JSON.stringify(result));
}
//# sourceMappingURL=account-switch.io.js.map