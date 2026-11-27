import { Tags } from './tags.ts';

const textEncoder = new TextEncoder();
/** Atoms are sent as ATOM_EXT like Discord does, every ETF decoder supports it. */
const atoms = {
	nil: new Uint8Array([Tags.ATOM, 0, 3, 110, 105, 108]),
	true: new Uint8Array([Tags.ATOM, 0, 4, 116, 114, 117, 101]),
	false: new Uint8Array([Tags.ATOM, 0, 5, 102, 97, 108, 115, 101]),
};

let buffer = new Uint8Array(4096);
let view = new DataView(buffer.buffer);
let offset = 0;

const ensure = (size: number): void => {
	if (offset + size <= buffer.length) return;
	let length = buffer.length * 2;
	while (length < offset + size) length *= 2;
	const next = new Uint8Array(length);
	next.set(buffer.subarray(0, offset));
	buffer = next;
	view = new DataView(buffer.buffer);
};

const writeBytes = (bytes: Uint8Array): void => {
	ensure(bytes.length);
	buffer.set(bytes, offset);
	offset += bytes.length;
};

const writeString = (value: string): void => {
	ensure(5 + value.length * 3);
	buffer[offset] = Tags.BINARY;
	const { written } = textEncoder.encodeInto(value, buffer.subarray(offset + 5));
	view.setUint32(offset + 1, written);
	offset += 5 + written;
};

const writeBig = (value: bigint): void => {
	const negative = value < 0n;
	let n = negative ? -value : value;
	ensure(3 + 255);
	buffer[offset] = Tags.SMALL_BIG;
	buffer[offset + 2] = negative ? 1 : 0;
	let length = 0;
	while (n > 0n) {
		buffer[offset + 3 + length++] = Number(n & 0xffn);
		n >>= 8n;
	}
	buffer[offset + 1] = length;
	offset += 3 + length;
};

const writeNumber = (value: number): void => {
	if (!Number.isInteger(value)) {
		ensure(9);
		buffer[offset] = Tags.NEW_FLOAT;
		view.setFloat64(offset + 1, value);
		offset += 9;
	} else if (value >= 0 && value <= 0xff) {
		ensure(2);
		buffer[offset++] = Tags.SMALL_INTEGER;
		buffer[offset++] = value;
	} else if (value >= -0x80000000 && value <= 0x7fffffff) {
		ensure(5);
		buffer[offset] = Tags.INTEGER;
		view.setInt32(offset + 1, value);
		offset += 5;
	} else writeBig(BigInt(value));
};

const writeTerm = (value: unknown): void => {
	switch (typeof value) {
		case 'string':
			writeString(value);
			return;
		case 'number':
			writeNumber(value);
			return;
		case 'boolean':
			writeBytes(value ? atoms.true : atoms.false);
			return;
		case 'bigint':
			writeBig(value);
			return;
		case 'undefined':
			writeBytes(atoms.nil);
			return;
		case 'object': {
			if (value === null) {
				writeBytes(atoms.nil);
				return;
			}
			if (Array.isArray(value)) {
				if (value.length === 0) {
					ensure(1);
					buffer[offset++] = Tags.NIL;
					return;
				}
				ensure(5);
				buffer[offset] = Tags.LIST;
				view.setUint32(offset + 1, value.length);
				offset += 5;
				for (const item of value) writeTerm(item);
				ensure(1);
				buffer[offset++] = Tags.NIL;
				return;
			}
			const entries = Object.entries(value).filter(([, v]) => v !== undefined);
			ensure(5);
			buffer[offset] = Tags.MAP;
			view.setUint32(offset + 1, entries.length);
			offset += 5;
			for (const [key, item] of entries) {
				writeString(key);
				writeTerm(item);
			}
			return;
		}
		default:
			throw new TypeError(`Cannot encode ${typeof value} to ETF`);
	}
};

/**
 * Encodes a value to ETF. Object keys are always encoded as binaries since Discord rejects atom keys.
 */
export const encode = (value: unknown): Uint8Array => {
	offset = 0;
	ensure(1);
	buffer[offset++] = Tags.VERSION;
	writeTerm(value);
	return buffer.slice(0, offset);
};
