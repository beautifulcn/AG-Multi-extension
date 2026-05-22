/**
 * Protobuf Utilities
 *
 * Provides manual encoding for Protocol Buffer messages.
 * This eliminates the need for large protobuf generation libraries,
 * specifically tailored for injecting tokens into state.vscdb.
 */
export declare class ProtobufUtils {
    private static concatBytes;
    static encodeVarint(value: number): Uint8Array;
    static encodeVarintField(fieldNum: number, value: number): Uint8Array;
    static encodeLenDelimField(fieldNum: number, data: Uint8Array): Uint8Array;
    static encodeStringField(fieldNum: number, value: string): Uint8Array;
    /**
     * Builds the inner OAuthInfo message.
     * Field 1: access_token
     * Field 2: token_type ("Bearer")
     * Field 3: refresh_token
     * Field 4: expiry (Timestamp Submessage: Field 1 = seconds)
     * Field 5: id_token (optional)
     * Field 6: is_gcp_tos (varint 1, only when true)
     *
     * Auto-corrects isGcpTos to false for personal email domains.
     */
    static createOAuthInfo(accessToken: string, refreshToken: string, expirySeconds: number, isGcpTos?: boolean, idToken?: string, email?: string): Uint8Array;
    /**
     * Wraps any payload in the Unified State Topic structure.
     */
    static createUnifiedStateEntry(sentinelKey: string, payload: Uint8Array): string;
    /**
     * Builds a single DataEntry (sentinelKey + row with value) as raw bytes.
     * Used internally to compose multi-entry Topics.
     */
    private static buildDataEntryBytes;
    /**
     * Creates a Topic protobuf with multiple DataEntry entries.
     * Returns base64-encoded string ready for state.vscdb.
     */
    static createMultiEntryTopic(entries: Array<{
        sentinelKey: string;
        value: string;
    }>): string;
    /**
     * Convenience method to build the final OAuthToken Topic for state.vscdb.
     *
     * Matches the reference app structure:
     * A single unified state entry with 'oauthTokenInfoSentinelKey' containing the Protobuf OAuthInfo.
     */
    static createUnifiedOAuthToken(accessToken: string, refreshToken: string, expirySeconds: number, isGcpTos?: boolean, idToken?: string, email?: string): string;
    /**
     * Builds the minimal UserStatus payload for state.vscdb.
     */
    static createMinimalUserStatusPayload(email: string): Uint8Array;
    /**
     * Builds a simple string payload (used for Enterprise Project ID).
     */
    static createStringValuePayload(value: string): Uint8Array;
}
//# sourceMappingURL=protobuf.utils.d.ts.map