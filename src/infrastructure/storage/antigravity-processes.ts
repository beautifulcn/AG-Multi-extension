import { execFileSync } from 'child_process';
import * as path from 'path';
import type { ProcessIdentity, SwitchPayload } from './account-switch.types';

const PROCESS_SCRIPT = '$ErrorActionPreference="Stop"; $ProgressPreference="SilentlyContinue"; @(Get-CimInstance Win32_Process | Where-Object { $_.ExecutablePath -and $_.CreationDate } | ForEach-Object { [pscustomobject]@{pid=$_.ProcessId;parentPid=$_.ParentProcessId;executable=$_.ExecutablePath;started=$_.CreationDate.ToUniversalTime().ToString("o")} }) | ConvertTo-Json -Compress';

export function listProcesses(): ProcessIdentity[] {
  if (process.platform === 'win32') {
    const output = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-EncodedCommand',
      Buffer.from(PROCESS_SCRIPT, 'utf16le').toString('base64')], { encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'], timeout: 10000, maxBuffer: 4 * 1024 * 1024 });
    const parsed = JSON.parse(output) as ProcessIdentity[] | ProcessIdentity;
    return (Array.isArray(parsed) ? parsed : [parsed]).filter(p => typeof p.executable === 'string');
  }
  const output = execFileSync('/bin/ps', ['-eo', 'pid=,ppid=,lstart=,comm='], { encoding: 'utf8', timeout: 5000 });
  return output.split('\n').flatMap(line => {
    const match = line.trim().match(/^(\d+)\s+(\d+)\s+(\S+\s+\S+\s+\d+\s+\S+\s+\d+)\s+(.+)$/);
    return match ? [{ pid: Number(match[1]), parentPid: Number(match[2]), started: match[3], executable: match[4] }] : [];
  });
}

function samePath(a: string, b: string): boolean {
  return process.platform === 'win32' ? path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase() : a === b;
}

export function captureAntigravityProcesses(executable: string, snapshot = listProcesses()): ProcessIdentity[] {
  const selected = new Set(snapshot.filter(p => samePath(p.executable, executable)).map(p => p.pid));
  let changed = true;
  while (changed) {
    changed = false;
    for (const p of snapshot) {
      if (selected.has(p.parentPid) && !selected.has(p.pid)) { selected.add(p.pid); changed = true; }
    }
  }
  return snapshot.filter(p => selected.has(p.pid));
}

export function sameProcess(current: ProcessIdentity, recorded: SwitchPayload['processIds'][number]): boolean {
  return current.pid === recorded.pid && current.started === recorded.started && samePath(current.executable, recorded.executable);
}

export async function waitForAntigravityExit(
  payload: SwitchPayload,
  dependencies: { snapshot?: () => ProcessIdentity[]; stop?: (pid: number) => void; sleep?: (ms: number) => Promise<void>; timeoutMs?: number; log?: (text: string) => void } = {},
): Promise<void> {
  const snapshot = dependencies.snapshot ?? listProcesses;
  const sleep = dependencies.sleep ?? (ms => new Promise(resolve => setTimeout(resolve, ms)));
  const stop = dependencies.stop ?? (pid => {
    if (process.platform === 'win32') {execFileSync('taskkill.exe', ['/PID', String(pid), '/F'], { windowsHide: true, stdio: 'ignore', timeout: 5000 });}
    else {process.kill(pid, 'SIGTERM');}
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
      if (stable) {return;}
      stable = true;
    } else {
      stable = false;
      // Only stop a captured backend after all IDE processes have exited. Never
      // force-close editor windows or an unrelated CLI with the same image name.
      if (ide.length === 0 && Date.now() - start > 10000) {
        for (const p of backend) {
          if (!snapshot().some(now => sameProcess(now, p))) {continue;}
          dependencies.log?.(`Stopping exited IDE's backend PID ${p.pid}.`);
          stop(p.pid);
        }
      }
    }
    await sleep(500);
  }
  throw new Error('Antigravity did not fully exit; account data was not changed.');
}
