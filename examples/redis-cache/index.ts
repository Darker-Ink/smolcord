import { Client, GatewayIntents } from 'smolcord';
import { redis, RedisScopedStore, RedisSessionStore, RedisStore } from './stores.ts';

// Bun only, uses Bun's built in Redis client. The cache survives restarts and can be shared between processes.
const client = new Client<true>({
	token: process.env.DISCORD_TOKEN!,
	intents: GatewayIntents.GUILDS | GatewayIntents.GUILD_MEMBERS,
	sessionStore: new RedisSessionStore(),
	cache: {
		guilds: new RedisStore('guilds'),
		users: new RedisStore('users'),
		channels: new RedisScopedStore('channels'),
		roles: new RedisScopedStore('roles'),
		members: new RedisScopedStore('members'),
		// Anything not listed stays in memory, `false` turns a resource off.
		presences: false,
		voiceStates: false,
	},
});

client.on('GUILD_ROLE_UPDATE', async (data, _shard, previous) => {
	// With async stores the previous value is a promise.
	const old = await previous;
	if (old && old.name !== data.role.name) console.log(`Role renamed ${old.name} -> ${data.role.name}`);
});

client.on('shardResumed', (shard) => {
	console.log(`Shard ${shard.id} resumed, the cache in Redis is still warm`);
});

client.on('guildsReady', async () => {
	const guilds = (await redis.send('HLEN', ['smolcord:guilds'])) as number;
	console.log(`Cache is warm, ${guilds} guilds in Redis`);
});

const shutdown = async () => {
	await client.destroy({ resumable: true });
	redis.close();
	process.exit(0);
};
process.once('SIGINT', () => void shutdown()).once('SIGTERM', () => void shutdown());

await client.connect();
