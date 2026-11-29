/**
 * Protobuf Utilities
 *
 * Provides manual encoding for Protocol Buffer messages.
 * This eliminates the need for large protobuf generation libraries,
 * specifically tailored for injecting tokens into state.vscdb.
 */
export declare class ProtobufUtils {
    /** Decode fields with explicit bounds checks; unknown fields are preserved. */
    static decodeFields(data: Uint8Array): Array<{
        number: number;
        wireType: number;
        value: Uint8Array | bigint;
    }>;
    static getBytesField(data: Uint8Array, number: number): Uint8Array | undefined;
    static getUnifiedValue(base64: string, sentinel: string): string | undefined;
    static extractUserStatusEmail(base64: string): string | null;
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
     * Antigravity IDE 2.x requires BOTH:
     * 1. oauthTokenInfoSentinelKey (Protobuf OAuthInfo payload)
     * 2. authStateWithContextSentinelKey (JSON auth state: { state: "signedIn", context: ... })
     */
    static createUnifiedOAuthToken(accessToken: string, refreshToken: string, expirySeconds: number, isGcpTos?: boolean, idToken?: string, email?: string, projectId?: string): string;
    /**
     * Builds the UserStatus payload for state.vscdb according to Antigravity 2.x schema:
     * Field 2 (varint): disable_telemetry / status flag = 1
     * Field 3 (string): displayName (fallback to email)
     * Field 7 (string): email
     * Field 31 (varint): has_used_antigravity = 1 (true)
     * Field 34 (varint): accepted_latest_terms_of_service = 1 (true)
     * Field 38 (string): profile_picture_url (optional)
     */
    static createUserStatusPayload(email: string, displayName?: string, avatarUrl?: string): Uint8Array;
    /**
     * Builds the minimal UserStatus payload for state.vscdb (legacy fallback).
     */
    static createMinimalUserStatusPayload(email: string): Uint8Array;
    /**
     * Builds a simple string payload (used for Enterprise Project ID).
     */
    static createStringValuePayload(value: string): Uint8Array;
}
//# sourceMappingURL=protobuf.utils.d.ts.map