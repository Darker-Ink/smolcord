type NumericLiteral<T extends number> = `${T}` extends `${infer N extends number}` ? N : T;

/**
 * Deeply swaps enum types from discord-api-types for their literal values,
 * so plain values and smolcord's constants are accepted and compared without importing enums.
 */
export type Loose<T> = T extends string
	? string extends T
		? T
		: `${T}`
	: T extends number
		? number extends T
			? T
			: NumericLiteral<T>
		: T extends bigint | boolean | null | undefined
			? T
			: T extends readonly (infer U)[]
				? Loose<U>[]
				: T extends object
					? { [K in keyof T]: Loose<T[K]> }
					: T;
