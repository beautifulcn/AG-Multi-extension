import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import * as http from 'http';

export interface RuntimeIdentity {
  email: string | null;
  pid: number;
  status?: 'verificationRequired' | 'ineligible';
  error?: string;
}

export function isProcessAlive(pid: number): boolean {
  if (!Number.isSafeInteger(pid) || pid <= 0) {return false;}
  try { process.kill(pid, 0); return true; }
  catch (error) { return (error as NodeJS.ErrnoException).code === 'EPERM'; }
}

export function getDaemonDirectories(): string[] {
  return ['antigravity', 'antigravity-ide'].map(name => path.join(os.homedir(), '.gemini', name, 'daemon'));
}

function requestRuntime<T>(port: number, csrfToken: string, method: 'GetAuthStatus' | 'GetUserStatus'): Promise<T> {
  return new Promise((resolve, reject) => {
    // A local RPC must bypass HTTP proxies and must never send the CSRF token off-host.
    const request = http.request({ hostname: '127.0.0.1', port,
      path: `/exa.language_server_pb.LanguageServerService/${method}`, method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': 2, 'x-codeium-csrf-token': csrfToken } }, response => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', chunk => {
        body += chunk;
        if (body.length > 4 * 1024 * 1024) {request.destroy(new Error('Runtime response too large.'));}
      });
      response.on('error', reject);
      response.on('end', () => {
        if (response.statusCode !== 200) { reject(new Error('Antigravity runtime is unavailable.')); return; }
        try {
          resolve(JSON.parse(body) as T);
        } catch { reject(new Error('Invalid Antigravity runtime response.')); }
      });
    });
    request.setTimeout(5000, () => request.destroy(new Error('Antigravity runtime request timed out.')));
    request.on('error', reject);
    request.end('{}');
  });
}

async function requestBackendIdentity(port: number, csrfToken: string): Promise<Omit<RuntimeIdentity, 'pid'>> {
  const auth = await requestRuntime<{ authResult?: { hasValidAuth?: boolean; uiMessage?: string; ineligible?: { verificationUrl?: string } } }>(port, csrfToken, 'GetAuthStatus');
  if (!auth.authResult) {throw new Error('Antigravity runtime did not return authentication status.');}
  if (auth.authResult.hasValidAuth !== true && !auth.authResult.ineligible) {return { email: null };}
  const data = await requestRuntime<{ userStatus?: { email?: unknown } }>(port, csrfToken, 'GetUserStatus');
  if (!data.userStatus) {throw new Error('Antigravity runtime did not return user status.');}
  const email = data.userStatus.email;
  const normalized = typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? email.trim() : null;
  if (auth.authResult.hasValidAuth !== true) {
    return { email: normalized, status: auth.authResult.ineligible?.verificationUrl ? 'verificationRequired' : 'ineligible', error: auth.authResult.uiMessage };
  }
  return { email: normalized };
}

/** Read the account actually used by a live agy backend, not an injected UI cache. */
export async function readRuntimeIdentity(directories = getDaemonDirectories()): Promise<RuntimeIdentity | undefined> {
  const files: Array<{ file: string; modified: number }> = [];
  for (const directory of directories) {
    if (!fs.existsSync(directory)) {continue;}
    for (const name of fs.readdirSync(directory)) {
      if (!/^hub_\d+\.json$/.test(name)) {continue;}
      const file = path.join(directory, name);
      try { files.push({ file, modified: fs.statSync(file).mtimeMs }); } catch { /* concurrent daemon cleanup */ }
    }
  }
  files.sort((a, b) => b.modified - a.modified);
  const visited = new Set<number>();
  const identities: RuntimeIdentity[] = [];
  for (const { file } of files) {
    try {
      const daemon = JSON.parse(fs.readFileSync(file, 'utf8')) as { pid: number; httpPort: number; csrfToken: string };
      if (visited.has(daemon.pid) || !isProcessAlive(daemon.pid)) {continue;}
      visited.add(daemon.pid);
      if (!Number.isInteger(daemon.httpPort) || daemon.httpPort < 1 || daemon.httpPort > 65535 || typeof daemon.csrfToken !== 'string') {continue;}
      const identity = await requestBackendIdentity(daemon.httpPort, daemon.csrfToken);
      identities.push({ ...identity, pid: daemon.pid });
    } catch { /* a live daemon can still be starting */ }
  }
  const emails = new Set(identities.map(identity => identity.email?.toLowerCase() ?? null));
  if (emails.size > 1) {throw new Error('Antigravity backends report conflicting accounts.');}
  return identities[0];
}
