// Discord always sends `{"t":"NAME","s":1,"op":0,"d":...}`, so the event name and sequence can be read
// without parsing the payload. Anything that doesn't match that exactly returns null and gets parsed in full.

export interface Peeked {
	t: string;
	s: number;
}

const QUOTE = 34;
const MAX_NAME = 64;
const PREFIX = '{"t":"';
const SEQUENCE = ',"s":';
const DISPATCH = ',"op":0,';
const prefixBytes = Buffer.from(PREFIX);
const sequenceBytes = Buffer.from(SEQUENCE);
const dispatchBytes = Buffer.from(DISPATCH);

export const peekText = (text: string): Peeked | null => {
	if (!text.startsWith(PREFIX)) return null;
	const end = text.indexOf('"', PREFIX.length);
	if (end === -1 || end > MAX_NAME || !text.startsWith(SEQUENCE, end + 1)) return null;
	let i = end + 1 + SEQUENCE.length;
	const start = i;
	let s = 0;
	for (let c = text.charCodeAt(i); c >= 48 && c <= 57; c = text.charCodeAt(++i)) s = s * 10 + c - 48;
	if (i === start || !text.startsWith(DISPATCH, i)) return null;
	return { t: text.slice(PREFIX.length, end), s };
};

const matches = (data: Uint8Array, offset: number, bytes: Uint8Array): boolean => {
	if (offset + bytes.length > data.length) return false;
	for (let i = 0; i < bytes.length; i++) if (data[offset + i] !== bytes[i]) return false;
	return true;
};

export const peekBytes = (data: Uint8Array): Peeked | null => {
	if (!matches(data, 0, prefixBytes)) return null;
	let end = prefixBytes.length;
	let t = '';
	for (; end < MAX_NAME && end < data.length && data[end] !== QUOTE; end++) t += String.fromCharCode(data[end]!);
	if (data[end] !== QUOTE || !matches(data, end + 1, sequenceBytes)) return null;
	let i = end + 1 + sequenceBytes.length;
	const start = i;
	let s = 0;
	for (let c = data[i]; c !== undefined && c >= 48 && c <= 57; c = data[++i]) s = s * 10 + c - 48;
	if (i === start || !matches(data, i, dispatchBytes)) return null;
	return { t, s };
};
