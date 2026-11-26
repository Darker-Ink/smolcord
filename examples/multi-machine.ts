import { Client, Coordinator, GatewayIntents, range, RemoteIdentifyLimiter } from 'smolcord';

// Run the coordinator once:       ROLE=coordinator bun examples/multi-machine.ts
// Then one node per machine:      ROLE=node SHARDS=0-7 COORDINATOR=10.0.0.1 bun examples/multi-machine.ts
const token = process.env.DISCORD_TOKEN!;
const secret = process.env.COORDINATOR_SECRET!;
const port = 7777;

if (process.env.ROLE === 'coordinator') {
	// Owns the identify buckets for every machine and hands out the gateway info so they agree on the shard count.
	const coordinator = new Coordinator({ token, secret });
	await coordinator.listen(port);
	const { totalShards, maxConcurrency } = await coordinator.info();
	console.log(`Coordinating ${totalShards} shards, ${maxConcurrency} identifies per 5s`);
} else {
	const limiter = RemoteIdentifyLimiter.connect({ host: process.env.COORDINATOR ?? '127.0.0.1', port, secret });
	const { totalShards, url } = await limiter.info();
	const [start = 0, end = totalShards - 1] = (process.env.SHARDS ?? '').split('-').map(Number);

	const client = new Client({
		token,
		intents: GatewayIntents.GUILDS,
		shardIds: range(start, end + 1),
		totalShards,
		url,
		identifyLimiter: limiter,
	});

	client.on('shardReady', (_data, shard) => {
		console.log(`Shard ${shard.id}/${totalShards} ready`);
	});

	await client.connect();
}
