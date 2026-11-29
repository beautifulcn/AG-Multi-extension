"use strict";
/**
 * Protobuf Utilities
 *
 * Provides manual encoding for Protocol Buffer messages.
 * This eliminates the need for large protobuf generation libraries,
 * specifically tailored for injecting tokens into state.vscdb.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProtobufUtils = void 0;
class ProtobufUtils {
    /** Decode fields with explicit bounds checks; unknown fields are preserved. */
    static decodeFields(data) {
        let offset = 0;
        const varint = () => {
            let result = 0n;
            for (let shift = 0n; shift < 70n; shift += 7n) {
                if (offset >= data.length)
                    throw new Error('Truncated protobuf varint.');
                const byte = data[offset++];
                result |= BigInt(byte & 127) << shift;
                if (byte < 128)
                    return result;
            }
            throw new Error('Invalid protobuf varint.');
        };
        const fields = [];
        while (offset < data.length) {
            const tag = Number(varint());
            const number = tag >>> 3;
            const wireType = tag & 7;
            if (!number)
                throw new Error('Invalid protobuf field.');
            if (wireType === 0) {
                fields.push({ number, wireType, value: varint() });
                continue;
            }
            const length = wireType === 2 ? Number(varint()) : wireType === 1 ? 8 : wireType === 5 ? 4 : -1;
            if (length < 0 || !Number.isSafeInteger(length) || length > data.length - offset)
                throw new Error('Invalid protobuf field length.');
            fields.push({ number, wireType, value: data.subarray(offset, offset + length) });
            offset += length;
        }
        return fields;
    }
    static getBytesField(data, number) {
        return this.decodeFields(data).find(field => field.number === number && field.wireType === 2)?.value;
    }
    static getUnifiedValue(base64, sentinel) {
        for (const entry of this.decodeFields(Buffer.from(base64, 'base64'))) {
            if (entry.number !== 1 || entry.wireType !== 2)
                continue;
            const data = entry.value;
            const key = this.getBytesField(data, 1);
            if (!key || Buffer.from(key).toString('utf8') !== sentinel)
                continue;
            const row = this.getBytesField(data, 2);
            const value = row && this.getBytesField(row, 1);
            return value ? Buffer.from(value).toString('utf8') : undefined;
        }
        return undefined;
    }
    static extractUserStatusEmail(base64) {
        try {
            const value = this.getUnifiedValue(base64, 'userStatusSentinelKey');
            if (!value)
                return null;
            const status = Buffer.from(value, 'base64');
            for (const number of [7, 3]) {
                const field = this.getBytesField(status, number);
                const email = field ? Buffer.from(field).toString('utf8').trim() : '';
                if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                    return email;
            }
            return null;
        }
        catch {
            return null;
        }
    }
    // --- Array Merge ---
    static concatBytes(...parts) {
        const totalLength = parts.reduce((sum, part) => sum + part.length, 0);
        const merged = new Uint8Array(totalLength);
        let offset = 0;
        for (const part of parts) {
            merged.set(part, offset);
            offset += part.length;
        }
        return merged;
    }
    // --- Varint Encoding (Wire Type 0) ---
    static encodeVarint(value) {
        const buf = [];
        let val = BigInt(value);
        while (val >= 128n) {
            buf.push(Number((val & 127n) | 128n));
            val >>= 7n;
        }
        buf.push(Number(val));
        return new Uint8Array(buf);
    }
    // --- Varint Field Encoding ---
    static encodeVarintField(fieldNum, value) {
        const tag = (fieldNum << 3) | 0; // wireType 0
        const tagBytes = this.encodeVarint(tag);
        const valueBytes = this.encodeVarint(value);
        return this.concatBytes(tagBytes, valueBytes);
    }
    // --- Length-Delimited General Field (Wire Type 2) ---
    static encodeLenDelimField(fieldNum, data) {
        const tag = (fieldNum << 3) | 2; // wireType 2
        const tagBytes = this.encodeVarint(tag);
        const lenBytes = this.encodeVarint(data.length);
        const result = new Uint8Array(tagBytes.length + lenBytes.length + data.length);
        result.set(tagBytes, 0);
        result.set(lenBytes, tagBytes.length);
        result.set(data, tagBytes.length + lenBytes.length);
        return result;
    }
    // --- String Field Encoding ---
    static encodeStringField(fieldNum, value) {
        const utf8Encode = new TextEncoder();
        const bytes = utf8Encode.encode(value);
        return this.encodeLenDelimField(fieldNum, bytes);
    }
    // ─── DOMAIN SPECIFIC BUILDERS ───────────────────────────────────────────────────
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
    static createOAuthInfo(accessToken, refreshToken, expirySeconds, isGcpTos = false, idToken, email) {
        // Auto-correction: personal emails should never have is_gcp_tos = true
        if (isGcpTos && email) {
            const { PERSONAL_EMAIL_DOMAINS } = require('../../core/constants/app.constants');
            const lowerEmail = email.toLowerCase();
            const isPersonal = PERSONAL_EMAIL_DOMAINS.some((domain) => lowerEmail.endsWith(domain));
            if (isPersonal) {
                isGcpTos = false;
            }
        }
        const field1 = this.encodeStringField(1, accessToken);
        const field2 = this.encodeStringField(2, 'Bearer');
        const field3 = this.encodeStringField(3, refreshToken);
        // Build Timestamp (submessage)
        const timestampTag = (1 << 3) | 0; // Field 1, wireType 0
        const tagBytes = this.encodeVarint(timestampTag);
        const secondsBytes = this.encodeVarint(expirySeconds);
        const timestampMsg = new Uint8Array(tagBytes.length + secondsBytes.length);
        timestampMsg.set(tagBytes, 0);
        timestampMsg.set(secondsBytes, tagBytes.length);
        const field4 = this.encodeLenDelimField(4, timestampMsg);
        const field5 = idToken ? this.encodeStringField(5, idToken) : new Uint8Array();
        const field6 = isGcpTos ? this.encodeVarintField(6, 1) : new Uint8Array();
        return this.concatBytes(field1, field2, field3, field4, field5, field6);
    }
    /**
     * Wraps any payload in the Unified State Topic structure.
     */
    static createUnifiedStateEntry(sentinelKey, payload) {
        // 1. Encode payload to Base64 and place in Field 1 of Row
        const payloadBase64 = Buffer.from(payload).toString('base64');
        const row = this.encodeStringField(1, payloadBase64);
        // 2. Build DataEntry: Field 1 = sentinelKey, Field 2 = row
        const dataEntry = this.concatBytes(this.encodeStringField(1, sentinelKey), this.encodeLenDelimField(2, row));
        // 3. Wrap DataEntry in Topic: Field 1 = dataEntry
        const topic = this.encodeLenDelimField(1, dataEntry);
        // 4. Return as Base64 string for the DB
        return Buffer.from(topic).toString('base64');
    }
    /**
     * Builds a single DataEntry (sentinelKey + row with value) as raw bytes.
     * Used internally to compose multi-entry Topics.
     */
    static buildDataEntryBytes(sentinelKey, value) {
        const row = this.encodeStringField(1, value);
        return this.concatBytes(this.encodeStringField(1, sentinelKey), this.encodeLenDelimField(2, row));
    }
    /**
     * Creates a Topic protobuf with multiple DataEntry entries.
     * Returns base64-encoded string ready for state.vscdb.
     */
    static createMultiEntryTopic(entries) {
        const entryParts = entries.map(e => this.encodeLenDelimField(1, this.buildDataEntryBytes(e.sentinelKey, e.value)));
        const topic = this.concatBytes(...entryParts);
        return Buffer.from(topic).toString('base64');
    }
    /**
     * Convenience method to build the final OAuthToken Topic for state.vscdb.
     *
     * Antigravity IDE 2.x requires BOTH:
     * 1. oauthTokenInfoSentinelKey (Protobuf OAuthInfo payload)
     * 2. authStateWithContextSentinelKey (JSON auth state: { state: "signedIn", context: ... })
     */
    static createUnifiedOAuthToken(accessToken, refreshToken, expirySeconds, isGcpTos = false, idToken, email, projectId) {
        // 1. Build the OAuthInfo protobuf (actual tokens)
        const oauthInfo = this.createOAuthInfo(accessToken, refreshToken, expirySeconds, isGcpTos, idToken, email);
        const oauthInfoBase64 = Buffer.from(oauthInfo).toString('base64');
        // 2. Build authStateWithContext JSON payload required by Antigravity 2.x
        const authStatePayload = JSON.stringify({
            state: 'signedIn',
            context: {
                project: projectId || '',
                showProjectError: false,
                errorMessage: '',
                ineligibleMessage: '',
                verificationUrl: '',
                isGcpTos: isGcpTos,
                browserOpenFailed: false,
                appealUrl: '',
                appealLinkText: '',
            },
        });
        // 3. Compose multi-entry Topic
        return this.createMultiEntryTopic([
            { sentinelKey: 'oauthTokenInfoSentinelKey', value: oauthInfoBase64 },
            { sentinelKey: 'authStateWithContextSentinelKey', value: authStatePayload },
        ]);
    }
    /**
     * Builds the UserStatus payload for state.vscdb according to Antigravity 2.x schema:
     * Field 2 (varint): disable_telemetry / status flag = 1
     * Field 3 (string): displayName (fallback to email)
     * Field 7 (string): email
     * Field 31 (varint): has_used_antigravity = 1 (true)
     * Field 34 (varint): accepted_latest_terms_of_service = 1 (true)
     * Field 38 (string): profile_picture_url (optional)
     */
    static createUserStatusPayload(email, displayName, avatarUrl) {
        const fields = [
            this.encodeVarintField(2, 1),
            this.encodeStringField(3, displayName || email),
            this.encodeStringField(7, email),
            this.encodeVarintField(31, 1), // has_used_antigravity = true
            this.encodeVarintField(34, 1), // accepted_latest_terms_of_service = true
        ];
        if (avatarUrl) {
            fields.push(this.encodeStringField(38, avatarUrl));
        }
        return this.concatBytes(...fields);
    }
    /**
     * Builds the minimal UserStatus payload for state.vscdb (legacy fallback).
     */
    static createMinimalUserStatusPayload(email) {
        return this.createUserStatusPayload(email);
    }
    /**
     * Builds a simple string payload (used for Enterprise Project ID).
     */
    static createStringValuePayload(value) {
        return this.encodeStringField(3, value);
    }
}
exports.ProtobufUtils = ProtobufUtils;
//# sourceMappingURL=protobuf.utils.js.map