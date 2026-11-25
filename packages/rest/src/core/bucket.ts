const UNLIMITED = Number.MAX_SAFE_INTEGER;

/**
 * Lets requests through while the bucket has room and queues the rest in order.
 * Until Discord reports a limit only one request is let through so the first response can teach us it.
 */
export class Bucket {
	limit = 1;
	remaining = 1;
	resetAt = 0;
	/** Set while the whole bucket is blocked by a 429. */
	blockedUntil = 0;
	#queue: (() => void)[] = [];
	#timer: ReturnType<typeof setTimeout> | null = null;
	#known = false;
	/** Requests let through that haven't reported back yet, Discord's `remaining` doesn't count these. */
	#inflight = 0;
	#interval: number;

	/**
	 * With an `interval` the bucket refills itself locally every interval, used for the global limit.
	 */
	constructor(limit?: number, interval = 0) {
		this.#interval = interval;
		if (limit !== undefined) {
			this.limit = this.remaining = limit;
			this.#known = true;
		}
	}

	get idle(): boolean {
		const now = Date.now();
		return this.#queue.length === 0 && this.#inflight === 0 && now >= this.resetAt && now >= this.blockedUntil;
	}

	acquire(): Promise<void> | undefined {
		if (this.#queue.length === 0 && this.#take()) return undefined;
		return new Promise((resolve) => {
			this.#queue.push(resolve);
			this.#drain();
		});
	}

	/**
	 * Updates the bucket from a response. Pass `null` when the response had no rate limit headers.
	 */
	update(limit: number | null, remaining: number, resetAfter: number): void {
		this.#inflight = Math.max(0, this.#inflight - 1);
		if (limit === null) {
			if (!this.#known) {
				this.limit = this.remaining = UNLIMITED;
				this.#known = true;
			}
		} else {
			const resetAt = Date.now() + resetAfter;
			const counted = Math.max(0, remaining - this.#inflight);
			const sameWindow = this.#known && Math.abs(resetAt - this.resetAt) < 50;
			this.remaining = sameWindow ? Math.min(this.remaining, counted) : counted;
			this.limit = limit;
			this.resetAt = resetAt;
			this.#known = true;
		}
		this.#drain();
	}

	/**
	 * Gives back a slot for a request that never reached Discord.
	 */
	release(): void {
		this.#inflight = Math.max(0, this.#inflight - 1);
		if (this.remaining < this.limit) this.remaining++;
		this.#drain();
	}

	block(ms: number): void {
		this.blockedUntil = Math.max(this.blockedUntil, Date.now() + ms);
		this.remaining = 0;
		this.resetAt = Math.max(this.resetAt, this.blockedUntil);
		this.#drain();
	}

	#take(): boolean {
		const now = Date.now();
		if (now < this.blockedUntil) return false;
		if (this.#known && now >= this.resetAt) {
			this.remaining = Math.max(0, this.limit - this.#inflight);
			if (this.#interval > 0) this.resetAt = now + this.#interval;
		}
		if (this.remaining <= 0) return false;
		this.remaining--;
		if (this.#interval === 0) this.#inflight++;
		return true;
	}

	#drain(): void {
		while (this.#queue.length > 0 && this.#take()) this.#queue.shift()!();
		if (this.#queue.length === 0 || this.#timer) return;
		const wait = Math.max(this.resetAt, this.blockedUntil) - Date.now();
		if (!this.#known && wait <= 0) return;
		this.#timer = setTimeout(
			() => {
				this.#timer = null;
				this.#drain();
			},
			Math.max(wait, 1),
		);
	}
}
