import { Client, GatewayIntents } from 'smolcord';
import { FileSessionStore } from './file-session-store.ts';

const client = new Client({
	token: process.env.DISCORD_TOKEN!,
	intents: GatewayIntents.GUILDS,
	sessionStore: new FileSessionStore('sessions.json'),
	// Resumed sessions don't resend GUILD_CREATE, so a fresh in-memory cache would stay empty.
	// Use a persistent cache like the redis-cache example if you need one across restarts.
	cache: false,
});

client.on('shardReady', (_data, shard) => {
	console.log(`Shard ${shard.id} started a new session`);
});

client.on('shardResumed', (shard) => {
	console.log(`Shard ${shard.id} resumed its previous session`);
});

// Saving on shutdown keeps the session resumable, Discord holds it for a short while after we disconnect.
const shutdown = async () => {
	await client.destroy({ resumable: true });
	process.exit(0);
};
process.once('SIGINT', () => void shutdown()).once('SIGTERM', () => void shutdown());

await client.connect();
