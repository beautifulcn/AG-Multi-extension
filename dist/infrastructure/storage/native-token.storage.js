"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NativeTokenStorage = void 0;
exports.runCredentialCommand = runCredentialCommand;
const child_process_1 = require("child_process");
const app_constants_1 = require("../../core/constants/app.constants");
// Credential bytes travel over stdin/stdout, never command-line arguments.
const WINDOWS_CREDENTIAL_SCRIPT = String.raw `
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
Add-Type -TypeDefinition @'
using System;
using System.ComponentModel;
using System.Runtime.InteropServices;
public static class AgMultiCredential {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct Credential {
    public uint Flags, Type;
    public string TargetName, Comment;
    public System.Runtime.InteropServices.ComTypes.FILETIME LastWritten;
    public uint CredentialBlobSize;
    public IntPtr CredentialBlob;
    public uint Persist, AttributeCount;
    public IntPtr Attributes;
    public string TargetAlias, UserName;
  }
  [DllImport("advapi32.dll", EntryPoint="CredReadW", CharSet=CharSet.Unicode, SetLastError=true)]
  static extern bool ReadCredential(string target, uint type, uint flags, out IntPtr value);
  [DllImport("advapi32.dll", EntryPoint="CredWriteW", CharSet=CharSet.Unicode, SetLastError=true)]
  static extern bool WriteCredential(ref Credential value, uint flags);
  [DllImport("advapi32.dll", EntryPoint="CredDeleteW", CharSet=CharSet.Unicode, SetLastError=true)]
  static extern bool DeleteCredential(string target, uint type, uint flags);
  [DllImport("advapi32.dll")] static extern void CredFree(IntPtr value);
  public static string Read(string target) {
    IntPtr ptr;
    if (!ReadCredential(target, 1, 0, out ptr)) {
      int code=Marshal.GetLastWin32Error();
      if (code==1168) return null;
      throw new Win32Exception(code);
    }
    try {
      Credential c=(Credential)Marshal.PtrToStructure(ptr, typeof(Credential));
      byte[] bytes=new byte[c.CredentialBlobSize];
      Marshal.Copy(c.CredentialBlob, bytes, 0, bytes.Length);
      return Convert.ToBase64String(bytes);
    } finally { CredFree(ptr); }
  }
  public static void Write(string target, string account, string value) {
    byte[] bytes=Convert.FromBase64String(value);
    IntPtr ptr=Marshal.AllocHGlobal(bytes.Length);
    try {
      Marshal.Copy(bytes,0,ptr,bytes.Length);
      Credential c=new Credential();
      c.Type=1; c.TargetName=target; c.UserName=account;
      c.CredentialBlobSize=(uint)bytes.Length; c.CredentialBlob=ptr; c.Persist=2;
      if (!WriteCredential(ref c,0)) throw new Win32Exception(Marshal.GetLastWin32Error());
    } finally { Marshal.FreeHGlobal(ptr); }
  }
  public static void Remove(string target) {
    if (!DeleteCredential(target,1,0) && Marshal.GetLastWin32Error()!=1168)
      throw new Win32Exception(Marshal.GetLastWin32Error());
  }
}
'@
$request = [Console]::In.ReadToEnd() | ConvertFrom-Json
switch ($request.action) {
  'read' { $value=[AgMultiCredential]::Read($request.target); @{value=$value} | ConvertTo-Json -Compress }
  'write' { [AgMultiCredential]::Write($request.target,$request.account,$request.value); '{"ok":true}' }
  'remove' { [AgMultiCredential]::Remove($request.target); '{"ok":true}' }
  default { throw 'Unknown credential operation' }
}
`;
function runCredentialCommand(executable, args, input) {
    return new Promise((resolve, reject) => {
        const child = (0, child_process_1.execFile)(executable, args, { windowsHide: true, timeout: 15000, maxBuffer: 1024 * 1024 }, (error, stdout) => {
            if (error) {
                // Some platform tools include their input in errors. Do not propagate it.
                const failure = new Error(`Credential store operation failed (${error.code ?? 'unknown'}).`);
                Object.assign(failure, { code: error.code });
                reject(failure);
            }
            else {
                resolve(stdout.trim());
            }
        });
        child.stdin?.on('error', () => { });
        child.stdin?.end(input);
    });
}
class NativeTokenStorage {
    service;
    account;
    platform;
    constructor(service = app_constants_1.NATIVE_AUTH.SERVICE, account = app_constants_1.NATIVE_AUTH.ACCOUNT, platform = process.platform) {
        this.service = service;
        this.account = account;
        this.platform = platform;
    }
    async windows(action, value) {
        const result = await runCredentialCommand('powershell.exe', [
            '-NoProfile', '-NonInteractive', '-EncodedCommand',
            Buffer.from(WINDOWS_CREDENTIAL_SCRIPT, 'utf16le').toString('base64'),
        ], JSON.stringify({ action, target: `${this.service}:${this.account}`, account: this.account,
            value: value === undefined ? undefined : Buffer.from(value, 'utf8').toString('base64') }));
        const parsed = JSON.parse(result);
        return parsed.value ? Buffer.from(parsed.value, 'base64').toString('utf8') : undefined;
    }
    async read() {
        if (this.platform === 'win32') {
            return this.windows('read');
        }
        try {
            if (this.platform === 'darwin') {
                return await runCredentialCommand('/usr/bin/security', ['find-generic-password', '-s', this.service, '-a', this.account, '-w']);
            }
            return (await runCredentialCommand('secret-tool', ['lookup', 'service', this.service, 'username', this.account])) || undefined;
        }
        catch (error) {
            const code = error.code;
            if ((this.platform === 'darwin' && code === 44) || (this.platform === 'linux' && code === 1)) {
                return undefined;
            }
            throw error;
        }
    }
    async write(value) {
        if (this.platform === 'win32') {
            await this.windows('write', value);
        }
        else if (this.platform === 'darwin') {
            const quote = (text) => '"' + text.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
            await runCredentialCommand('/usr/bin/security', ['-i'], `add-generic-password -U -s ${quote(this.service)} -a ${quote(this.account)} -w ${quote(value)}\n`);
        }
        else {
            await runCredentialCommand('secret-tool', ['store', '--label=Antigravity', 'service', this.service, 'username', this.account], value);
        }
    }
    async remove() {
        if (this.platform === 'win32') {
            await this.windows('remove');
        }
        else if (this.platform === 'darwin') {
            await runCredentialCommand('/usr/bin/security', ['delete-generic-password', '-s', this.service, '-a', this.account]);
        }
        else {
            await runCredentialCommand('secret-tool', ['clear', 'service', this.service, 'username', this.account]);
        }
    }
}
exports.NativeTokenStorage = NativeTokenStorage;
//# sourceMappingURL=native-token.storage.js.map