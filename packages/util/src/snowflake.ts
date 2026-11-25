import { DiscordEpoch } from '@smolcord/constants';

export interface DeconstructedSnowflake {
	timestamp: number;
	workerId: number;
	processId: number;
	increment: number;
}

/**
 * @see https://discord.com/developers/docs/reference#snowflakes
 */
export const snowflakeTimestamp = (id: string): number => Number(BigInt(id) >> 22n) + DiscordEpoch;

export const deconstructSnowflake = (id: string): DeconstructedSnowflake => {
	const value = BigInt(id);
	return {
		timestamp: Number(value >> 22n) + DiscordEpoch,
		workerId: Number((value >> 17n) & 0x1fn),
		processId: Number((value >> 12n) & 0x1fn),
		increment: Number(value & 0xfffn),
	};
};

/**
 * The smallest snowflake for a time, useful for `before`/`after` pagination.
 */
export const snowflakeFromTimestamp = (timestamp: number | Date): string =>
	(BigInt(Number(timestamp) - DiscordEpoch) << 22n).toString();
