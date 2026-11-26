import { Coordinator } from 'smolcord';

// Run once, somewhere every machine can reach. It owns the identify queue for all of them
// and hands out the gateway info so every machine agrees on the shard count.
const coordinator = new Coordinator({ token: process.env.DISCORD_TOKEN!, secret: process.env.COORDINATOR_SECRET! });
await coordinator.listen(Number(process.env.COORDINATOR_PORT ?? 7777));

const { totalShards, maxConcurrency } = await coordinator.info();
console.log(`Coordinating ${totalShards} shards, ${maxConcurrency} identifies every 5 seconds`);
