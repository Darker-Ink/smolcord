import { createHash, randomBytes } from 'node:crypto';
import net from 'node:net';
import tls from 'node:tls';
import type { GatewaySocket, SocketHandlers } from '../types.ts';

const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const HEADER_END = Buffer.from('\r\n\r\n');

const Opcode = { CONTINUATION: 0, TEXT: 1, BINARY: 2, CLOSE: 8, PING: 9, PONG: 10 } as const;

/**
 * A minimal WebSocket client straight on top of a TCP or TLS socket. It skips the event objects and
 * copies the standard `WebSocket` makes per message, which is most of Node's cost at high throughput.
 * @see https://datatracker.ietf.org/doc/html/rfc6455
 */
export class NodeSocket implements GatewaySocket {
	#socket: net.Socket;
	#handlers: SocketHandlers;
	#key = randomBytes(16).toString('base64');
	#state: 'connecting' | 'open' | 'closed' = 'connecting';
	/** Chunks of a frame that hasn't fully arrived yet, joined once it has. */
	#chunks: Buffer[] = [];
	#queued = 0;
	#needed = 0;
	#fragments: Buffer[] = [];
	#fragmentOpcode = 0;
	#closeCode = 1006;
	#closeReason = '';

	constructor(url: string, handlers: SocketHandlers) {
		this.#handlers = handlers;
		const { protocol, hostname, port, pathname, search } = new URL(url);
		const secure = protocol === 'wss:' || protocol === 'https:';
		const host = hostname.startsWith('[') ? hostname.slice(1, -1) : hostname;
		const options = { host, port: Number(port) || (secure ? 443 : 80) };
		this.#socket = secure
			? tls.connect({ ...options, servername: net.isIP(host) ? '' : host, ALPNProtocols: ['http/1.1'] })
			: net.connect(options);
		this.#socket.setNoDelay(true);

		const headers = [
			`GET ${pathname}${search} HTTP/1.1`,
			`Host: ${hostname}${port ? `:${port}` : ''}`,
			'Upgrade: websocket',
			'Connection: Upgrade',
			`Sec-WebSocket-Key: ${this.#key}`,
			'Sec-WebSocket-Version: 13',
		];
		this.#socket.write(`${headers.join('\r\n')}\r\n\r\n`);
		this.#socket.on('data', (chunk: Buffer) => {
			this.#onData(chunk);
		});
		this.#socket.on('error', (error) => this.#handlers.error?.(error));
		this.#socket.on('close', () => {
			this.#finish();
		});
	}

	get open(): boolean {
		return this.#state === 'open';
	}

	send(data: string | Uint8Array): void {
		if (this.#state !== 'open') return;
		this.#write(
			typeof data === 'string' ? Opcode.TEXT : Opcode.BINARY,
			typeof data === 'string' ? Buffer.from(data) : data,
		);
	}

	close(code: number): void {
		if (this.#state === 'closed') return;
		const wasOpen = this.#state === 'open';
		this.#state = 'closed';
		this.#handlers = { message: () => undefined, close: () => undefined };
		if (wasOpen) {
			const payload = Buffer.allocUnsafe(2);
			payload.writeUInt16BE(code);
			this.#write(Opcode.CLOSE, payload, true);
			this.#socket.end();
			setTimeout(() => this.#socket.destroy(), 5_000).unref();
		} else this.#socket.destroy();
	}

	#onData(chunk: Buffer): void {
		this.#queued += chunk.length;
		if (this.#chunks.length > 0) {
			this.#chunks.push(chunk);
			if (this.#queued < this.#needed) return;
		}
		let data = this.#chunks.length > 0 ? Buffer.concat(this.#chunks, this.#queued) : chunk;
		this.#chunks = [];
		this.#queued = 0;
		this.#needed = 0;

		if (this.#state === 'connecting') {
			const end = data.indexOf(HEADER_END);
			if (end === -1) {
				this.#keep(data, 0);
				return;
			}
			if (!this.#handshake(data.toString('latin1', 0, end))) return;
			data = data.subarray(end + 4);
		}

		let offset = 0;
		while (this.#state === 'open') {
			const available = data.length - offset;
			if (available < 2) break;
			const first = data[offset]!;
			const second = data[offset + 1]!;
			let length = second & 0x7f;
			let header = 2;
			if (length === 126) {
				if (available < 4) break;
				length = data.readUInt16BE(offset + 2);
				header = 4;
			} else if (length === 127) {
				if (available < 10) break;
				length = Number(data.readBigUInt64BE(offset + 2));
				header = 10;
			}
			if (second & 0x80) header += 4;
			if (available < header + length) {
				this.#needed = header + length;
				break;
			}

			const start = offset + header;
			offset = start + length;
			this.#onFrame(first & 0x80, first & 0x0f, data.subarray(start, offset));
		}

		if (offset < data.length && this.#state !== 'closed') this.#keep(data.subarray(offset), this.#needed);
	}

	#keep(rest: Buffer, needed: number): void {
		this.#chunks = [rest];
		this.#queued = rest.length;
		this.#needed = needed;
	}

	#handshake(response: string): boolean {
		const lines = response.split('\r\n');
		const accept = createHash('sha1')
			.update(this.#key + GUID)
			.digest('base64');
		const valid =
			lines[0]?.startsWith('HTTP/1.1 101') &&
			lines.some((line) => line.toLowerCase() === `sec-websocket-accept: ${accept.toLowerCase()}`);
		if (!valid) {
			this.#closeCode = 1002;
			this.#closeReason = `Unexpected handshake response: ${lines[0] ?? ''}`;
			this.#socket.destroy();
			return false;
		}
		this.#state = 'open';
		return true;
	}

	#onFrame(fin: number, opcode: number, payload: Buffer): void {
		if (opcode >= Opcode.CLOSE) {
			if (opcode === Opcode.PING) this.#write(Opcode.PONG, payload);
			else if (opcode === Opcode.CLOSE) {
				this.#closeCode = payload.length >= 2 ? payload.readUInt16BE(0) : 1005;
				this.#closeReason = payload.length > 2 ? payload.toString('utf8', 2) : '';
				this.#socket.end();
			}
			return;
		}

		if (!fin || opcode === Opcode.CONTINUATION) {
			if (opcode !== Opcode.CONTINUATION) this.#fragmentOpcode = opcode;
			this.#fragments.push(payload);
			if (!fin) return;
			payload = Buffer.concat(this.#fragments);
			opcode = this.#fragmentOpcode;
			this.#fragments = [];
		}

		this.#handlers.message(opcode === Opcode.TEXT ? payload.toString('utf8') : payload);
	}

	#write(opcode: number, payload: Uint8Array, force = false): void {
		if (this.#state !== 'open' && !force) return;
		const length = payload.length;
		const header = length < 126 ? 6 : length < 65_536 ? 8 : 14;
		const frame = Buffer.allocUnsafe(header + length);
		frame[0] = 0x80 | opcode;
		if (length < 126) frame[1] = 0x80 | length;
		else if (length < 65_536) {
			frame[1] = 0x80 | 126;
			frame.writeUInt16BE(length, 2);
		} else {
			frame[1] = 0x80 | 127;
			frame.writeBigUInt64BE(BigInt(length), 2);
		}
		const mask = randomBytes(4);
		mask.copy(frame, header - 4);
		for (let i = 0; i < length; i++) frame[header + i] = payload[i]! ^ mask[i & 3]!;
		this.#socket.write(frame);
	}

	#finish(): void {
		if (this.#state === 'closed') return;
		this.#state = 'closed';
		this.#handlers.close(this.#closeCode, this.#closeReason);
	}
}

export const connectNodeSocket = (url: string, handlers: SocketHandlers): GatewaySocket =>
	new NodeSocket(url, handlers);
