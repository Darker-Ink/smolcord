import type { ScopedStore, Store } from './types.ts';

export interface MemoryStoreOptions<V> {
	/**
	 * Drop entries that weren't written or read for this long, in milliseconds. Entries are kept in two generations
	 * that rotate every `ttl / 2`, so an entry lives between half and all of the ttl and nothing is tracked per entry.
	 */
	ttl?: number;
	/** Max entries, per scope for scoped stores. The oldest written are evicted first. */
	limit?: number;
	/** Keep only these top level fields, the rest of the payload can be garbage collected right away. */
	fields?: readonly string[];
	/** Store what this returns instead, runs after `fields`. */
	transform?: (value: V) => V;
}

type Shape<V> = ((value: V) => V) | null;

const shape = <V>({ fields, transform }: MemoryStoreOptions<V>): Shape<V> => {
	const pick = fields
		? (value: V) => {
				const source = value as Record<string, unknown>;
				const picked: Record<string, unknown> = {};
				for (const field of fields) if (field in source) picked[field] = source[field];
				return picked as V;
			}
		: null;
	if (pick && transform) return (value) => transform(pick(value));
	return pick ?? transform ?? null;
};

const rotate = (ttl: number | undefined, fn: () => void): ReturnType<typeof setInterval> | null => {
	if (!ttl) return null;
	const timer = setInterval(fn, ttl / 2);
	timer.unref();
	return timer;
};

export class MemoryStore<V> implements Store<V> {
	readonly limit: number;
	#current = new Map<string, V>();
	#previous: Map<string, V> | null;
	#shape: Shape<V>;
	#timer: ReturnType<typeof setInterval> | null;

	constructor(options: MemoryStoreOptions<V> = {}) {
		this.limit = options.limit ?? Infinity;
		this.#shape = shape(options);
		this.#previous = options.ttl ? new Map() : null;
		this.#timer = rotate(options.ttl, () => {
			this.#previous = this.#current;
			this.#current = new Map();
		});
	}

	get size(): number {
		return this.#current.size + (this.#previous?.size ?? 0);
	}

	get(id: string): V | undefined {
		const value = this.#current.get(id);
		if (value !== undefined || !this.#previous) return value;
		const old = this.#previous.get(id);
		if (old !== undefined) {
			this.#previous.delete(id);
			this.#current.set(id, old);
		}
		return old;
	}

	set(id: string, value: V): void {
		this.#current.set(id, this.#shape ? this.#shape(value) : value);
		this.#previous?.delete(id);
		if (this.#current.size > this.limit) this.#current.delete(this.#current.keys().next().value!);
	}

	delete(id: string): V | undefined {
		const value = this.#current.get(id) ?? this.#previous?.get(id);
		this.#current.delete(id);
		this.#previous?.delete(id);
		return value;
	}

	*values(): IterableIterator<V> {
		yield* this.#current.values();
		if (this.#previous) for (const [id, value] of this.#previous) if (!this.#current.has(id)) yield value;
	}

	clear(): void {
		this.#current.clear();
		this.#previous?.clear();
	}

	destroy(): void {
		if (this.#timer) clearInterval(this.#timer);
		this.clear();
	}
}

export class MemoryScopedStore<V> implements ScopedStore<V> {
	readonly limit: number;
	#current = new Map<string, Map<string, V>>();
	#previous: Map<string, Map<string, V>> | null;
	#shape: Shape<V>;
	#timer: ReturnType<typeof setInterval> | null;

	constructor(options: MemoryStoreOptions<V> = {}) {
		this.limit = options.limit ?? Infinity;
		this.#shape = shape(options);
		this.#previous = options.ttl ? new Map() : null;
		this.#timer = rotate(options.ttl, () => {
			this.#previous = this.#current;
			this.#current = new Map();
		});
	}

	get(scope: string, id: string): V | undefined {
		const value = this.#current.get(scope)?.get(id);
		if (value !== undefined || !this.#previous) return value;
		const old = this.#previous.get(scope);
		const found = old?.get(id);
		if (found !== undefined) {
			old!.delete(id);
			this.#scope(scope).set(id, found);
		}
		return found;
	}

	set(scope: string, id: string, value: V): void {
		const map = this.#scope(scope);
		map.set(id, this.#shape ? this.#shape(value) : value);
		this.#previous?.get(scope)?.delete(id);
		if (map.size > this.limit) map.delete(map.keys().next().value!);
	}

	delete(scope: string, id: string): V | undefined {
		const current = this.#current.get(scope);
		const previous = this.#previous?.get(scope);
		const value = current?.get(id) ?? previous?.get(id);
		current?.delete(id);
		previous?.delete(id);
		if (current?.size === 0) this.#current.delete(scope);
		return value;
	}

	list(scope: string): V[] {
		const current = this.#current.get(scope);
		const previous = this.#previous?.get(scope);
		if (!previous?.size) return current ? [...current.values()] : [];
		const values = current ? [...current.values()] : [];
		for (const [id, value] of previous) if (!current?.has(id)) values.push(value);
		return values;
	}

	clear(scope: string): void {
		this.#current.delete(scope);
		this.#previous?.delete(scope);
	}

	destroy(): void {
		if (this.#timer) clearInterval(this.#timer);
		this.#current.clear();
		this.#previous?.clear();
	}

	#scope(scope: string): Map<string, V> {
		let map = this.#current.get(scope);
		if (!map) {
			map = new Map();
			this.#current.set(scope, map);
		}
		return map;
	}
}
