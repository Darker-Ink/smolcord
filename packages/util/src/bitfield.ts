type Bits = number | bigint;

export const hasFlags = <T extends Bits>(value: T, flags: T): boolean => (value & flags) === flags;

export const hasAnyFlag = <T extends Bits>(value: T, flags: T): boolean =>
	typeof value === 'bigint' ? (value & (flags as bigint)) !== 0n : (value & (flags as number)) !== 0;

export const addFlags = <T extends Bits>(value: T, flags: T): T => (value | flags) as T;

export const removeFlags = <T extends Bits>(value: T, flags: T): T =>
	(typeof value === 'bigint' ? value & ~(flags as bigint) : value & ~(flags as number)) as T;

/**
 * Names of the flags set in a value, e.g. `flagNames(BigInt(role.permissions), Permissions)`.
 */
export const flagNames = <T extends Bits>(value: T, table: Readonly<Record<string, T>>): string[] =>
	Object.keys(table).filter((name) => hasFlags(value, table[name]!));
