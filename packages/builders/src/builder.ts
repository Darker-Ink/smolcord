/** A builder or the raw object it builds. */
export type Buildable<T> = T | { toJSON(): T };

export const resolve = <T>(value: Buildable<T>): T =>
	typeof value === 'object' && value !== null && 'toJSON' in value && typeof value.toJSON === 'function'
		? value.toJSON()
		: (value as T);

/**
 * Base for every builder. `data` holds the raw payload being built and can be edited directly.
 */
export class Builder<T> {
	readonly data: Record<string, unknown>;

	constructor(data: Partial<T> = {}) {
		this.data = { ...data };
	}

	toJSON(): T {
		return { ...this.data } as T;
	}
}

export class ComponentBuilder<T extends { type: number; id?: number }> extends Builder<T> {
	constructor(type: T['type'], data: Partial<T> = {}) {
		super({ ...data, type });
	}

	/** @see https://discord.com/developers/docs/components/reference#anatomy-of-a-component */
	setId(id: number): this {
		this.data.id = id;
		return this;
	}
}

export const attachment = (name: string): string => `attachment://${name}`;
