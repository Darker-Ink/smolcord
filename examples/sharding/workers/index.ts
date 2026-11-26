import { isMainThread } from 'node:worker_threads';
import { Client, GatewayIntents, spawnWorkers, workerShardOptions } from 'smolcord';

const token = process.env.DISCORD_TOKEN!;

if (isMainThread) {
	// Splits Discord's recommended shard count across 4 threads and owns the identify queue for all of them.
	const { workers } = await spawnWorkers({ token, file: new URL(import.meta.url), workers: 4 });
	console.log(`Started ${workers.size} workers`);
} else {
	// Each worker is a full client with its own shards, cache and listeners, nothing is sent across threads.
	const { workerId, ...shards } = workerShardOptions();
	const client = new Client({ token, intents: GatewayIntents.GUILDS, ...shards });

	client.on('guildsReady', () => {
		console.log(`Worker ${workerId} ready with shards ${shards.shardIds.join(', ')}`);
	});

	await client.connect();
}
