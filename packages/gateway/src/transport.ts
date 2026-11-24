import net from 'node:net';

export interface Transport<Send, Receive> {
	send(message: Send): void;
	onMessage(listener: (message: Receive) => void): void;
	/** Called every time the transport (re)connects. */
	onOpen?(listener: () => void): void;
	onClose?(listener: () => void): void;
	close(): void;
}

export interface PortLike {
	postMessage(message: unknown): void;
	on(event: 'message', listener: (message: unknown) => void): unknown;
}

interface Envelope {
	smolcord: unknown;
}

const isEnvelope = (message: unknown): message is Envelope =>
	typeof message === 'object' && message !== null && 'smolcord' in message;

/**
 * Wraps a worker or `parentPort`. Messages are enveloped so they don't clash with your own.
 */
export const portTransport = <Send, Receive>(port: PortLike): Transport<Send, Receive> => ({
	send: (message) => {
		port.postMessage({ smolcord: message });
	},
	onMessage: (listener) => {
		port.on('message', (message) => {
			if (isEnvelope(message)) listener(message.smolcord as Receive);
		});
	},
	close: () => undefined,
});

/**
 * Newline delimited JSON over a TCP socket.
 */
export class SocketTransport<Send, Receive> implements Transport<Send, Receive> {
	#socket: net.Socket | null = null;
	#options: { host: string; port: number } | null;
	#buffer = '';
	#queue: string[] = [];
	#closed = false;
	#attempts = 0;
	#messageListeners: ((message: Receive) => void)[] = [];
	#openListeners: (() => void)[] = [];
	#closeListeners: (() => void)[] = [];

	/**
	 * Pass a socket to wrap an accepted connection, or an address to connect and keep reconnecting.
	 */
	constructor(target: net.Socket | { host: string; port: number }) {
		if (target instanceof net.Socket) {
			this.#options = null;
			this.#attach(target);
		} else {
			this.#options = target;
			this.#connect();
		}
	}

	send(message: Send): void {
		const line = `${JSON.stringify(message)}\n`;
		if (this.#socket && !this.#socket.connecting) this.#socket.write(line);
		else if (this.#options) this.#queue.push(line);
	}

	onMessage(listener: (message: Receive) => void): void {
		this.#messageListeners.push(listener);
	}

	onOpen(listener: () => void): void {
		this.#openListeners.push(listener);
	}

	onClose(listener: () => void): void {
		this.#closeListeners.push(listener);
	}

	close(): void {
		this.#closed = true;
		this.#socket?.destroy();
		this.#socket = null;
	}

	#connect(): void {
		const socket = net.connect(this.#options!);
		socket.once('connect', () => {
			this.#attempts = 0;
			for (const listener of this.#openListeners) listener();
			for (const line of this.#queue.splice(0)) socket.write(line);
		});
		this.#attach(socket);
	}

	#attach(socket: net.Socket): void {
		this.#socket = socket;
		socket.setNoDelay(true);
		socket.setEncoding('utf8');
		socket.on('data', (chunk: string) => {
			this.#buffer += chunk;
			let index: number;
			while ((index = this.#buffer.indexOf('\n')) !== -1) {
				const line = this.#buffer.slice(0, index);
				this.#buffer = this.#buffer.slice(index + 1);
				let message: Receive;
				try {
					message = JSON.parse(line) as Receive;
				} catch {
					socket.destroy();
					return;
				}
				for (const listener of this.#messageListeners) listener(message);
			}
		});
		socket.on('error', () => undefined);
		socket.on('close', () => {
			this.#buffer = '';
			this.#socket = null;
			for (const listener of this.#closeListeners) listener();
			if (this.#closed || !this.#options) return;
			const delay = Math.min(500 * 2 ** this.#attempts++, 10_000);
			setTimeout(() => {
				if (!this.#closed) this.#connect();
			}, delay);
		});
	}
}
