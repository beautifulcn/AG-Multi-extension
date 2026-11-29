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
exports.isProcessAlive = isProcessAlive;
exports.getDaemonDirectories = getDaemonDirectories;
exports.readRuntimeIdentity = readRuntimeIdentity;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
const http = __importStar(require("http"));
function isProcessAlive(pid) {
    if (!Number.isSafeInteger(pid) || pid <= 0) {
        return false;
    }
    try {
        process.kill(pid, 0);
        return true;
    }
    catch (error) {
        return error.code === 'EPERM';
    }
}
function getDaemonDirectories() {
    return ['antigravity', 'antigravity-ide'].map(name => path.join(os.homedir(), '.gemini', name, 'daemon'));
}
function requestRuntime(port, csrfToken, method) {
    return new Promise((resolve, reject) => {
        // A local RPC must bypass HTTP proxies and must never send the CSRF token off-host.
        const request = http.request({ hostname: '127.0.0.1', port,
            path: `/exa.language_server_pb.LanguageServerService/${method}`, method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Content-Length': 2, 'x-codeium-csrf-token': csrfToken } }, response => {
            let body = '';
            response.setEncoding('utf8');
            response.on('data', chunk => {
                body += chunk;
                if (body.length > 4 * 1024 * 1024) {
                    request.destroy(new Error('Runtime response too large.'));
                }
            });
            response.on('error', reject);
            response.on('end', () => {
                if (response.statusCode !== 200) {
                    reject(new Error('Antigravity runtime is unavailable.'));
                    return;
                }
                try {
                    resolve(JSON.parse(body));
                }
                catch {
                    reject(new Error('Invalid Antigravity runtime response.'));
                }
            });
        });
        request.setTimeout(5000, () => request.destroy(new Error('Antigravity runtime request timed out.')));
        request.on('error', reject);
        request.end('{}');
    });
}
async function requestBackendIdentity(port, csrfToken) {
    const auth = await requestRuntime(port, csrfToken, 'GetAuthStatus');
    if (!auth.authResult) {
        throw new Error('Antigravity runtime did not return authentication status.');
    }
    if (auth.authResult.hasValidAuth !== true && !auth.authResult.ineligible) {
        return { email: null };
    }
    const data = await requestRuntime(port, csrfToken, 'GetUserStatus');
    if (!data.userStatus) {
        throw new Error('Antigravity runtime did not return user status.');
    }
    const email = data.userStatus.email;
    const normalized = typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? email.trim() : null;
    if (auth.authResult.hasValidAuth !== true) {
        return { email: normalized, status: auth.authResult.ineligible?.verificationUrl ? 'verificationRequired' : 'ineligible', error: auth.authResult.uiMessage };
    }
    return { email: normalized };
}
/** Read the account actually used by a live agy backend, not an injected UI cache. */
async function readRuntimeIdentity(directories = getDaemonDirectories()) {
    const files = [];
    for (const directory of directories) {
        if (!fs.existsSync(directory)) {
            continue;
        }
        for (const name of fs.readdirSync(directory)) {
            if (!/^hub_\d+\.json$/.test(name)) {
                continue;
            }
            const file = path.join(directory, name);
            try {
                files.push({ file, modified: fs.statSync(file).mtimeMs });
            }
            catch { /* concurrent daemon cleanup */ }
        }
    }
    files.sort((a, b) => b.modified - a.modified);
    const visited = new Set();
    const identities = [];
    for (const { file } of files) {
        try {
            const daemon = JSON.parse(fs.readFileSync(file, 'utf8'));
            if (visited.has(daemon.pid) || !isProcessAlive(daemon.pid)) {
                continue;
            }
            visited.add(daemon.pid);
            if (!Number.isInteger(daemon.httpPort) || daemon.httpPort < 1 || daemon.httpPort > 65535 || typeof daemon.csrfToken !== 'string') {
                continue;
            }
            const identity = await requestBackendIdentity(daemon.httpPort, daemon.csrfToken);
            identities.push({ ...identity, pid: daemon.pid });
        }
        catch { /* a live daemon can still be starting */ }
    }
    const emails = new Set(identities.map(identity => identity.email?.toLowerCase() ?? null));
    if (emails.size > 1) {
        throw new Error('Antigravity backends report conflicting accounts.');
    }
    return identities[0];
}
//# sourceMappingURL=antigravity-runtime.js.map