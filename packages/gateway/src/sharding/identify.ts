import { sleep } from '../util.ts';

export interface IdentifyLimiter {
	/**
	 * Resolves once the shard is allowed to identify.
	 */
	acquire(shardId: number, signal?: AbortSignal): Promise<void>;
}

const IDENTIFY_INTERVAL = 5_000;

/**
 * Allows one identify per `shard_id % max_concurrency` key every 5 seconds.
 * @see https://discord.com/developers/docs/events/gateway#sharding-max-concurrency
 */
export class LocalIdentifyLimiter implements IdentifyLimiter {
	readonly maxConcurrency: number;
	readonly interval: number;
	#next = new Map<number, number>();

	constructor(maxConcurrency = 1, interval = IDENTIFY_INTERVAL) {
		this.maxConcurrency = maxConcurrency;
		this.interval = interval;
	}

	async acquire(shardId: number, signal?: AbortSignal): Promise<void> {
		const key = shardId % this.maxConcurrency;
		const now = Date.now();
		const at = Math.max(now, this.#next.get(key) ?? 0);
		this.#next.set(key, at + this.interval);
		if (at > now) await sleep(at - now, signal);
	}
}
