import { readFileSync, writeFileSync } from 'node:fs';
import type { SessionInfo, SessionStore } from 'smolcord';

/**
 * Keeps sessions in a JSON file so a restarted process resumes them instead of identifying again,
 * which replays missed events and skips the identify rate limit.
 */
export class FileSessionStore implements SessionStore {
	readonly path: string;
	#sessions: Map<number, SessionInfo>;

	constructor(path: string) {
		this.path = path;
		try {
			const saved = JSON.parse(readFileSync(path, 'utf8')) as Record<string, SessionInfo>;
			this.#sessions = new Map(Object.entries(saved).map(([id, session]) => [Number(id), session]));
		} catch {
			this.#sessions = new Map();
		}
	}

	get(shardId: number): SessionInfo | undefined {
		return this.#sessions.get(shardId);
	}

	set(shardId: number, session: SessionInfo | null): void {
		if (session) this.#sessions.set(shardId, session);
		else this.#sessions.delete(shardId);
		writeFileSync(this.path, JSON.stringify(Object.fromEntries(this.#sessions)));
	}
}
