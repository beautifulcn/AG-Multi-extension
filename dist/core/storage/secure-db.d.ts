/**
 * Secure JSON Database
 *
 * A generic file-based database that stores data securely encrypted on disk.
 * The file is saved directly in the Antigravity OS-specific configuration folder.
 */
export declare class SecureDatabase<T extends Record<string, any>> {
    private filename;
    private defaultData;
    private filePath;
    private data;
    private isLoaded;
    /**
     * @param filename The name of the file (e.g., 'helper_accounts.enc')
     * @param defaultData Default structure if the file doesn't exist
     */
    constructor(filename: string, defaultData: T);
    /**
     * Initializes the database, loading from disk.
     */
    load(): T;
    /**
     * Saves the current state of the database securely to disk.
     */
    save(): void;
    /**
     * Gets the current data object.
     */
    getData(): T;
    /**
     * Updates the database with new partial data and saves it.
     */
    update(partialData: Partial<T>): void;
    /**
     * Overwrites the database entirely and saves it.
     */
    set(newData: T): void;
}
//# sourceMappingURL=secure-db.d.ts.map