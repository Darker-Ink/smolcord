import type { ScopedStore, Store } from './types.ts';

export class MemoryStore<V> implements Store<V> {
	readonly map = new Map<string, V>();

	get(id: string): V | undefined {
		return this.map.get(id);
	}

	set(id: string, value: V): void {
		this.map.set(id, value);
	}

	delete(id: string): V | undefined {
		const value = this.map.get(id);
		this.map.delete(id);
		return value;
	}
}

export interface MemoryScopedStoreOptions {
	/** Max values per scope, the oldest inserted are evicted first. */
	limit?: number;
}

export class MemoryScopedStore<V> implements ScopedStore<V> {
	readonly scopes = new Map<string, Map<string, V>>();
	readonly limit: number;

	constructor(options: MemoryScopedStoreOptions = {}) {
		this.limit = options.limit ?? Infinity;
	}

	get(scope: string, id: string): V | undefined {
		return this.scopes.get(scope)?.get(id);
	}

	set(scope: string, id: string, value: V): void {
		let map = this.scopes.get(scope);
		if (!map) {
			map = new Map();
			this.scopes.set(scope, map);
		}
		map.set(id, value);
		if (map.size > this.limit) map.delete(map.keys().next().value!);
	}

	delete(scope: string, id: string): V | undefined {
		const map = this.scopes.get(scope);
		if (!map) return undefined;
		const value = map.get(id);
		map.delete(id);
		if (map.size === 0) this.scopes.delete(scope);
		return value;
	}

	list(scope: string): V[] {
		const map = this.scopes.get(scope);
		return map ? [...map.values()] : [];
	}

	clear(scope: string): void {
		this.scopes.delete(scope);
	}
}
