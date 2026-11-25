const keys = new Map<string, Promise<CryptoKey>>();
const textEncoder = new TextEncoder();

const fromHex = (hex: string): Uint8Array<ArrayBuffer> => {
	const bytes = new Uint8Array(hex.length / 2);
	for (let i = 0; i < bytes.length; i++) bytes[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
	return bytes;
};

/**
 * Verifies the `X-Signature-Ed25519` and `X-Signature-Timestamp` headers of an incoming interaction.
 * @see https://discord.com/developers/docs/interactions/overview#setting-up-an-endpoint-validating-security-request-headers
 */
export const verifyInteraction = async (
	body: string,
	signature: string,
	timestamp: string,
	publicKey: string,
): Promise<boolean> => {
	let key = keys.get(publicKey);
	if (!key) {
		key = crypto.subtle.importKey('raw', fromHex(publicKey), { name: 'Ed25519' }, false, ['verify']);
		keys.set(publicKey, key);
	}
	try {
		return await crypto.subtle.verify(
			'Ed25519',
			await key,
			fromHex(signature),
			textEncoder.encode(timestamp + body),
		);
	} catch {
		return false;
	}
};
