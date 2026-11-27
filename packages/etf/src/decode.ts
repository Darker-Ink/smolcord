import { Tags } from './tags.ts';

interface CachedKey {
	bytes: Uint8Array;
	value: string;
}

/**
 * Map keys repeat in every payload, reusing their strings skips most allocations. Hits are compared byte for byte.
 */
const keyCache = new Map<number, CachedKey>();
const KEY_CACHE_LIMIT = 4096;
const KEY_MAX_LENGTH = 32;

interface FastBuffer extends Buffer {
	utf8Slice?(start: number, end: number): string;
}

/** Undocumented but present on Node and Bun buffers, it skips the argument checks `toString` does. */
const hasUtf8Slice = typeof (Buffer.prototype as FastBuffer).utf8Slice === 'function';

/**
 * Converts an unsigned 64 bit integer split into two 32 bit halves into a decimal string without BigInt.
 */
const u64ToString = (hi: number, lo: number): string => {
	const low = hi * 67296 + lo;
	const top = hi * 42949 + Math.floor(low / 1e5);
	const rest = String(low % 1e5);
	return top === 0 ? rest : `${top}${'00000'.slice(rest.length)}${rest}`;
};

const atomValue = (name: string): unknown => {
	switch (name) {
		case 'nil':
		case 'null':
			return null;
		case 'true':
			return true;
		case 'false':
			return false;
		default:
			return name;
	}
};

/**
 * Decodes an ETF payload. Integers too large to be safely represented as a number (snowflakes) become strings.
 */
export const decode = (data: Uint8Array): unknown => {
	const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
	let offset = 0;

	// Buffer's native slices are much faster than TextDecoder for the many short strings in a payload.
	const buffer: FastBuffer = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
	const utf8 = (start: number, end: number): string =>
		hasUtf8Slice ? buffer.utf8Slice!(start, end) : buffer.toString('utf8', start, end);

	const string = (length: number): string => {
		const start = offset;
		offset += length;
		return utf8(start, offset);
	};

	const key = (): unknown => {
		const tag = data[offset]!;
		if (tag !== Tags.BINARY && tag !== Tags.ATOM) return term();
		const length = tag === Tags.BINARY ? view.getUint32(offset + 1) : view.getUint16(offset + 1);
		const start = offset + (tag === Tags.BINARY ? 5 : 3);
		if (length > KEY_MAX_LENGTH) return term();

		const end = start + length;
		let hash = length;
		for (let i = start; i < end; i++) hash = (Math.imul(hash, 31) + data[i]!) | 0;
		const cached = keyCache.get(hash);
		offset = end;
		if (cached?.bytes.length === length) {
			let i = 0;
			while (i < length && cached.bytes[i] === data[start + i]) i++;
			if (i === length) return cached.value;
		}
		const value = utf8(start, end);
		if (keyCache.size < KEY_CACHE_LIMIT) keyCache.set(hash, { bytes: data.slice(start, end), value });
		return value;
	};

	const big = (length: number): number | string => {
		const negative = data[offset++] === 1;
		let value: number | string;
		if (length <= 6) {
			value = 0;
			for (let i = length - 1; i >= 0; i--) value = value * 256 + data[offset + i]!;
		} else if (length <= 8) {
			const lo = view.getUint32(offset, true);
			const hi =
				length === 8
					? view.getUint32(offset + 4, true)
					: length === 7
						? view.getUint16(offset + 4, true) + data[offset + 6]! * 65536
						: view.getUint16(offset + 4, true);
			value = hi < 0x200000 ? hi * 4294967296 + lo : u64ToString(hi, lo);
		} else {
			let n = 0n;
			for (let i = length - 1; i >= 0; i--) n = (n << 8n) | BigInt(data[offset + i]!);
			value = n <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(n) : n.toString();
		}
		offset += length;
		if (!negative) return value;
		return typeof value === 'number' ? -value : `-${value}`;
	};

	const term = (): unknown => {
		const tag = data[offset++];
		switch (tag) {
			case Tags.SMALL_INTEGER:
				return data[offset++];
			case Tags.INTEGER: {
				const value = view.getInt32(offset);
				offset += 4;
				return value;
			}
			case Tags.NEW_FLOAT: {
				const value = view.getFloat64(offset);
				offset += 8;
				return value;
			}
			case Tags.FLOAT:
				return Number.parseFloat(string(31));
			case Tags.BINARY: {
				const length = view.getUint32(offset);
				offset += 4;
				return string(length);
			}
			case Tags.SMALL_ATOM:
			case Tags.SMALL_ATOM_UTF8:
				return atomValue(string(data[offset++]!));
			case Tags.ATOM:
			case Tags.ATOM_UTF8: {
				const length = view.getUint16(offset);
				offset += 2;
				return atomValue(string(length));
			}
			case Tags.MAP: {
				const arity = view.getUint32(offset);
				offset += 4;
				const object: Record<string, unknown> = {};
				for (let i = 0; i < arity; i++) {
					const name = key() as string;
					object[name] = term();
				}
				return object;
			}
			case Tags.LIST: {
				const length = view.getUint32(offset);
				offset += 4;
				const array = new Array<unknown>(length);
				for (let i = 0; i < length; i++) array[i] = term();
				if (data[offset] === Tags.NIL) offset++;
				else term();
				return array;
			}
			case Tags.NIL:
				return [];
			case Tags.STRING: {
				const length = view.getUint16(offset);
				offset += 2;
				const array = Array.from(data.subarray(offset, offset + length));
				offset += length;
				return array;
			}
			case Tags.SMALL_TUPLE:
			case Tags.LARGE_TUPLE: {
				let arity: number;
				if (tag === Tags.SMALL_TUPLE) arity = data[offset++]!;
				else {
					arity = view.getUint32(offset);
					offset += 4;
				}
				const array = new Array<unknown>(arity);
				for (let i = 0; i < arity; i++) array[i] = term();
				return array;
			}
			case Tags.SMALL_BIG:
				return big(data[offset++]!);
			case Tags.LARGE_BIG: {
				const length = view.getUint32(offset);
				offset += 4;
				return big(length);
			}
			default:
				throw new Error(`Unsupported ETF tag ${tag} at offset ${offset - 1}`);
		}
	};

	if (data[offset++] !== Tags.VERSION) throw new Error('Invalid ETF version');
	return term();
};
