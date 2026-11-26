import { APIBaseURL, APIVersion } from '@smolcord/constants';
import { detectRuntime } from '@smolcord/runtime';
import type { Runtime } from '@smolcord/runtime';
import type { APIGatewayBotInfo } from 'discord-api-types/v10';
import { sleep } from '../util.ts';

export interface GatewayInfo {
	url: string;
	totalShards: number;
	maxConcurrency: number;
}

/**
 * @see https://discord.com/developers/docs/events/gateway#get-gateway-bot
 */
export interface GatewayInfoOptions {
	/** Change this to use a proxy or a server that mimics Discord. @default 'https://discord.com/api' */
	api?: string | undefined;
	/** @default 10 */
	version?: number | undefined;
	runtime?: Runtime | undefined;
}

export const fetchGatewayInfo = async (token: string, options: GatewayInfoOptions = {}): Promise<GatewayInfo> => {
	const runtime = options.runtime ?? detectRuntime();
	let response: Response;
	for (let attempt = 0; ; attempt++) {
		response = await runtime.fetch(`${options.api ?? APIBaseURL}/v${options.version ?? APIVersion}/gateway/bot`, {
			headers: { Authorization: `Bot ${token}` },
		});
		if (response.status !== 429 || attempt === 4) break;
		const { retry_after } = (await response.json()) as { retry_after: number };
		await sleep(retry_after * 1_000);
	}
	if (!response.ok) throw new Error(`Failed to fetch gateway info: ${response.status} ${await response.text()}`);
	const data = (await response.json()) as APIGatewayBotInfo;
	return { url: data.url, totalShards: data.shards, maxConcurrency: data.session_start_limit.max_concurrency };
};

export const shardIdForGuild = (guildId: string, totalShards: number): number =>
	Number((BigInt(guildId) >> 22n) % BigInt(totalShards));

export const range = (start: number, end: number): number[] =>
	Array.from({ length: Math.max(0, end - start) }, (_, i) => start + i);
