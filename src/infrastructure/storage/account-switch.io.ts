import * as fs from 'fs';
import * as crypto from 'crypto';
import type { SwitchPayload, SwitchResult } from './account-switch.types';

export function encryptPayload(payload: SwitchPayload): { encrypted: Buffer; key: Buffer } {
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(payload), 'utf8'), cipher.final()]);
  return { key, encrypted: Buffer.concat([iv, cipher.getAuthTag(), body]) };
}

export function decryptPayload(encrypted: Buffer, key: Buffer): SwitchPayload {
  const cipher = crypto.createDecipheriv('aes-256-gcm', key, encrypted.subarray(0, 12));
  cipher.setAuthTag(encrypted.subarray(12, 28));
  return JSON.parse(Buffer.concat([cipher.update(encrypted.subarray(28)), cipher.final()]).toString('utf8')) as SwitchPayload;
}

export async function atomicWrite(file: string, data: Buffer | string): Promise<void> {
  const temporary = `${file}.ag-multi-${crypto.randomUUID()}.tmp`;
  try {
    const fd = fs.openSync(temporary, 'wx', 0o600);
    try { fs.writeFileSync(fd, data); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    for (let attempt = 0; ; attempt++) {
      try { fs.renameSync(temporary, file); break; }
      catch (error) {
        if (attempt >= 7 || !['EBUSY', 'EPERM', 'EACCES'].includes((error as NodeJS.ErrnoException).code ?? '')) {throw error;}
        await new Promise(resolve => setTimeout(resolve, 250));
      }
    }
  } finally { if (fs.existsSync(temporary)) {fs.unlinkSync(temporary);} }
}

export async function writeSwitchResult(payload: Pick<SwitchPayload, 'operationId' | 'email' | 'resultPath'>, phase: SwitchResult['phase'], extra: Partial<SwitchResult> = {}): Promise<void> {
  const result: SwitchResult = { operationId: payload.operationId, email: payload.email, phase, updatedAt: new Date().toISOString(), ...extra };
  await atomicWrite(payload.resultPath, JSON.stringify(result));
}
