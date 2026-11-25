import type { SessionInfo } from '../shard/shard.ts';

export interface SessionStore {
	get(shardId: number): SessionInfo | null | undefined | Promise<SessionInfo | null | undefined>;
	set(shardId: number, session: SessionInfo | null): void | Promise<void>;
}

export class MemorySessionStore implements SessionStore {
	readonly sessions = new Map<number, SessionInfo>();

	get(shardId: number): SessionInfo | undefined {
		return this.sessions.get(shardId);
	}

	set(shardId: number, session: SessionInfo | null): void {
		if (session) this.sessions.set(shardId, session);
		else this.sessions.delete(shardId);
	}
}
