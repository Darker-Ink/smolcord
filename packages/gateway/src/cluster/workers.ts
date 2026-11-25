import { availableParallelism } from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { Coordinator } from './coordinator.ts';
import type { CoordinatorOptions, CoordinatorRequest, CoordinatorResponse } from './coordinator.ts';
import { RemoteIdentifyLimiter } from './coordinator.ts';
import { range } from '../sharding/info.ts';
import type { ShardManagerOptions } from '../sharding/manager.ts';
import { portTransport } from './transport.ts';

export interface SpawnWorkersOptions extends CoordinatorOptions {
	/** The file each worker runs. */
	file: string | URL;
	/** @default os.availableParallelism() */
	workers?: number;
	/** Shards this machine runs. Defaults to every shard. */
	shardIds?: number[];
	/** Restart workers that exit with a non-zero code. @default true */
	respawn?: boolean;
	/** Passed to every worker, readable through `workerShardOptions().data`. */
	data?: unknown;
}

export interface WorkerShardData {
	workerId: number;
	shardIds: number[];
	totalShards: number;
	url: string;
	data: unknown;
}

export interface Cluster {
	coordinator: Coordinator;
	workers: Map<number, Worker>;
}

const chunk = <T>(items: T[], count: number): T[][] => {
	const size = Math.ceil(items.length / count);
	return Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size));
};

/**
 * Splits shards across worker threads. Each worker runs `file` with its own shard manager, cache and listeners.
 */
export const spawnWorkers = async (options: SpawnWorkersOptions): Promise<Cluster> => {
	const coordinator = new Coordinator(options);
	const info = await coordinator.info();
	const shardIds = options.shardIds ?? range(0, info.totalShards);
	const groups = chunk(shardIds, Math.min(options.workers ?? availableParallelism(), shardIds.length));
	const workers = new Map<number, Worker>();

	const start = (workerId: number, ids: number[]) => {
		const data: WorkerShardData = {
			workerId,
			shardIds: ids,
			totalShards: info.totalShards,
			url: info.url,
			data: options.data,
		};
		const worker = new Worker(options.file, { workerData: { smolcord: data } });
		coordinator.attach(portTransport<CoordinatorResponse, CoordinatorRequest>(worker));
		worker.on('exit', (code) => {
			workers.delete(workerId);
			if (code !== 0 && options.respawn !== false) start(workerId, ids);
		});
		workers.set(workerId, worker);
	};

	groups.forEach((ids, workerId) => {
		start(workerId, ids);
	});
	return { coordinator, workers };
};

/**
 * Inside a worker started by `spawnWorkers`, returns the options to pass to its `ShardManager`.
 */
export const workerShardOptions = (): Required<
	Pick<ShardManagerOptions, 'shardIds' | 'totalShards' | 'url' | 'identifyLimiter'>
> &
	Pick<WorkerShardData, 'workerId' | 'data'> => {
	const data = (workerData as { smolcord?: WorkerShardData } | null)?.smolcord;
	if (isMainThread || !parentPort || !data) throw new Error('workerShardOptions must be called in a smolcord worker');
	return {
		workerId: data.workerId,
		shardIds: data.shardIds,
		totalShards: data.totalShards,
		url: data.url,
		data: data.data,
		identifyLimiter: new RemoteIdentifyLimiter(portTransport<CoordinatorRequest, CoordinatorResponse>(parentPort)),
	};
};
