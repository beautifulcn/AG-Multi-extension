/**
 * State Database Service
 *
 * Injects Protobuf-encoded OAuth tokens into the Antigravity state.vscdb
 * SQLite database to perform seamless account switching.
 *
 * KEY DESIGN: Antigravity caches state.vscdb in memory and overwrites
 * the file on shutdown. Direct file writes while Antigravity is running
 * are always lost. Therefore we:
 *   1. Spawn a detached "inject-worker" process
 *   2. Close the Antigravity window (which triggers its flush)
 *   3. The worker waits for the file to stabilize, then overwrites it
 *   4. Antigravity relaunches and reads the new data
 */
import * as vscode from 'vscode';
import { Account, AccountTokens } from '../../core/domain/models/account.model';
import { DeviceProfile } from '../../core/domain/models/device-profile.model';
export declare class StateDbService {
    private readonly context?;
    constructor(context?: vscode.ExtensionContext | undefined);
    injectAccountState(account: Account, tokens: AccountTokens, deviceProfile?: DeviceProfile | null): Promise<'success' | 'cancelled' | 'error'>;
    private triggerWorkerAndClose;
    /**
     * Returns the worker script that runs AFTER Antigravity has fully exited.
     *
     * Flow:
     *   1. Polls for any running Antigravity.exe processes (excluding own PID)
     *   2. Waits until none remain (meaning the flush completed)
     *   3. Waits a safety margin for OS file lock release
     *   4. Injects new data into state.vscdb
     *   5. Relaunches Antigravity
     */
    private getWorkerScript;
    private findAntigravityExe;
    /**
     * Reads the currently active email from Antigravity's state.vscdb.
     * This allows the extension to detect which account Antigravity is currently
     * using, even if it was switched outside this extension.
     *
     * Returns null if the database doesn't exist or the email can't be extracted.
     */
    readCurrentEmailFromDb(): Promise<string | null>;
    /**
     * Extracts the email from a base64-encoded userStatus protobuf.
     * The structure is: Topic → DataEntry → Row → UserStatus payload.
     * The email is stored in field 3 and field 7 of the UserStatus payload.
     */
    private extractEmailFromUserStatus;
    /**
     * Extracts a length-delimited field (wire type 2) from protobuf bytes.
     */
    private extractField;
    /**
     * Extracts a string field (wire type 2, interpreted as UTF-8) from protobuf bytes.
     */
    private extractStringField;
    /**
     * Reads a varint from a buffer at the given offset.
     */
    private readVarint;
    private checkAntigravityVersion;
    private writeDeviceProfileToStorageJson;
    private shouldEnableGcpTos;
    private performRollingBackup;
}
//# sourceMappingURL=state-db.service.d.ts.map