export type Listener<Args extends unknown[]> = (...args: Args) => unknown;

type EventMap<Events> = { [K in keyof Events]: unknown[] };

/**
 * Minimal typed event emitter. Listener arrays are copy-on-write so emitting never allocates.
 */
export class Emitter<Events extends EventMap<Events>> {
	#listeners = new Map<keyof Events, Listener<never>[]>();

	on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): this {
		const listeners = this.#listeners.get(event);
		this.#listeners.set(event, listeners ? [...listeners, listener] : [listener]);
		return this;
	}

	once<K extends keyof Events>(event: K, listener: Listener<Events[K]>): this {
		const wrapped = (...args: Events[K]) => {
			this.off(event, wrapped);
			return listener(...args);
		};
		return this.on(event, wrapped);
	}

	off<K extends keyof Events>(event: K, listener?: Listener<Events[K]>): this {
		if (!listener) {
			this.#listeners.delete(event);
			return this;
		}
		const listeners = this.#listeners.get(event)?.filter((l) => l !== listener);
		if (listeners?.length) this.#listeners.set(event, listeners);
		else this.#listeners.delete(event);
		return this;
	}

	emit<K extends keyof Events>(event: K, ...args: Events[K]): boolean {
		const listeners = this.#listeners.get(event) as Listener<Events[K]>[] | undefined;
		if (!listeners) {
			if (event === 'error') throw args[0];
			return false;
		}
		// Calling with a fixed arity avoids spreading the arguments for every listener, emit is on the hot path.
		const call = listeners as unknown as ((a?: unknown, b?: unknown, c?: unknown) => unknown)[];
		const [a, b, c] = args;
		if (args.length <= 3) for (const listener of call) listener(a, b, c);
		else for (const listener of listeners) listener(...args);
		return true;
	}

	listenerCount(event: keyof Events): number {
		return this.#listeners.get(event)?.length ?? 0;
	}
}
