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
exports.listProcesses = listProcesses;
exports.captureAntigravityProcesses = captureAntigravityProcesses;
exports.sameProcess = sameProcess;
exports.waitForAntigravityExit = waitForAntigravityExit;
const child_process_1 = require("child_process");
const path = __importStar(require("path"));
const PROCESS_SCRIPT = '$ErrorActionPreference="Stop"; $ProgressPreference="SilentlyContinue"; @(Get-CimInstance Win32_Process | Where-Object { $_.ExecutablePath -and $_.CreationDate } | ForEach-Object { [pscustomobject]@{pid=$_.ProcessId;parentPid=$_.ParentProcessId;executable=$_.ExecutablePath;started=$_.CreationDate.ToUniversalTime().ToString("o")} }) | ConvertTo-Json -Compress';
function listProcesses() {
    if (process.platform === 'win32') {
        const output = (0, child_process_1.execFileSync)('powershell.exe', ['-NoProfile', '-NonInteractive', '-EncodedCommand',
            Buffer.from(PROCESS_SCRIPT, 'utf16le').toString('base64')], { encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'], timeout: 10000, maxBuffer: 4 * 1024 * 1024 });
        const parsed = JSON.parse(output);
        return (Array.isArray(parsed) ? parsed : [parsed]).filter(p => typeof p.executable === 'string');
    }
    const output = (0, child_process_1.execFileSync)('/bin/ps', ['-eo', 'pid=,ppid=,lstart=,comm='], { encoding: 'utf8', timeout: 5000 });
    return output.split('\n').flatMap(line => {
        const match = line.trim().match(/^(\d+)\s+(\d+)\s+(\S+\s+\S+\s+\d+\s+\S+\s+\d+)\s+(.+)$/);
        return match ? [{ pid: Number(match[1]), parentPid: Number(match[2]), started: match[3], executable: match[4] }] : [];
    });
}
function samePath(a, b) {
    return process.platform === 'win32' ? path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase() : a === b;
}
function captureAntigravityProcesses(executable, snapshot = listProcesses()) {
    const selected = new Set(snapshot.filter(p => samePath(p.executable, executable)).map(p => p.pid));
    let changed = true;
    while (changed) {
        changed = false;
        for (const p of snapshot) {
            if (selected.has(p.parentPid) && !selected.has(p.pid)) {
                selected.add(p.pid);
                changed = true;
            }
        }
    }
    return snapshot.filter(p => selected.has(p.pid));
}
function sameProcess(current, recorded) {
    return current.pid === recorded.pid && current.started === recorded.started && samePath(current.executable, recorded.executable);
}
async function waitForAntigravityExit(payload, dependencies = {}) {
    const snapshot = dependencies.snapshot ?? listProcesses;
    const sleep = dependencies.sleep ?? (ms => new Promise(resolve => setTimeout(resolve, ms)));
    const stop = dependencies.stop ?? (pid => {
        if (process.platform === 'win32') {
            (0, child_process_1.execFileSync)('taskkill.exe', ['/PID', String(pid), '/F'], { windowsHide: true, stdio: 'ignore', timeout: 5000 });
        }
        else {
            process.kill(pid, 'SIGTERM');
        }
    });
    const start = Date.now();
    const timeout = dependencies.timeoutMs ?? 60000;
    let stable = false;
    while (Date.now() - start < timeout) {
        // An observation failure throws; it must never be mistaken for process exit.
        const current = snapshot().filter(p => p.pid !== process.pid);
        const ide = current.filter(p => samePath(p.executable, payload.executable));
        const backend = current.filter(p => /^(agy(?:\.exe)?|language_server.*)$/i.test(path.basename(p.executable))
            && payload.processIds.some(recorded => sameProcess(p, recorded)));
        if (ide.length === 0 && backend.length === 0) {
            if (stable) {
                return;
            }
            stable = true;
        }
        else {
            stable = false;
            // Only stop a captured backend after all IDE processes have exited. Never
            // force-close editor windows or an unrelated CLI with the same image name.
            if (ide.length === 0 && Date.now() - start > 10000) {
                for (const p of backend) {
                    if (!snapshot().some(now => sameProcess(now, p))) {
                        continue;
                    }
                    dependencies.log?.(`Stopping exited IDE's backend PID ${p.pid}.`);
                    stop(p.pid);
                }
            }
        }
        await sleep(500);
    }
    throw new Error('Antigravity did not fully exit; account data was not changed.');
}
//# sourceMappingURL=antigravity-processes.js.map