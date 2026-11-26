import { Client, GatewayIntents, range, RemoteIdentifyLimiter } from 'smolcord';

// One per machine, e.g. SHARDS=0-15 on the first and SHARDS=16-31 on the second.
const limiter = RemoteIdentifyLimiter.connect({
	host: process.env.COORDINATOR_HOST ?? '127.0.0.1',
	port: Number(process.env.COORDINATOR_PORT ?? 7777),
	secret: process.env.COORDINATOR_SECRET!,
});
const { totalShards, url } = await limiter.info();
const [first = 0, last = totalShards - 1] = (process.env.SHARDS ?? '').split('-').filter(Boolean).map(Number);

const client = new Client({
	token: process.env.DISCORD_TOKEN!,
	intents: GatewayIntents.GUILDS,
	shardIds: range(first, last + 1),
	totalShards,
	url,
	identifyLimiter: limiter,
});

client.on('shardReady', (_data, shard) => {
	console.log(`Shard ${shard.id}/${totalShards} ready`);
});

await client.connect();
