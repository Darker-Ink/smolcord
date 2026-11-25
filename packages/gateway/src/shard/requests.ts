import { randomUUID } from 'node:crypto';
import { GatewayIntents, GatewayOpcodes } from '@smolcord/constants';
import type {
	APIGuildMember,
	APISoundboardSound,
	GatewayChannelInfoDispatchData,
	GatewayPresenceUpdate,
	GatewayRequestChannelInfoData,
	GatewayRequestGuildMembersData,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import type { DispatchPayload } from '../events.ts';
import type { Shard } from './shard.ts';

export interface GuildMembersResult {
	members: Loose<APIGuildMember>[];
	presences: Loose<GatewayPresenceUpdate>[];
	not_found: string[];
}

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type RequestGuildMembersOptions = Loose<DistributiveOmit<GatewayRequestGuildMembersData, 'nonce'>> & {
	nonce?: string;
};

/**
 * Listens for dispatches until `handle` returns true. The timeout restarts with every matching dispatch.
 */
const collect = <T>(
	shard: Shard,
	timeout: number,
	handle: (payload: DispatchPayload, resolve: (value: T) => void) => boolean,
	send: () => void,
): Promise<T> =>
	new Promise((resolve, reject) => {
		let timer: ReturnType<typeof setTimeout>;
		const done = () => {
			clearTimeout(timer);
			shard.off('dispatch', listener);
			shard.off('status', onStatus);
		};
		const arm = () => {
			clearTimeout(timer);
			timer = setTimeout(() => {
				done();
				reject(new Error(`Shard ${shard.id} request timed out`));
			}, timeout);
		};
		const listener = (payload: DispatchPayload) => {
			if (
				handle(payload, (value) => {
					done();
					resolve(value);
				})
			)
				arm();
		};
		const onStatus = (status: string) => {
			if (status !== 'disconnected') return;
			done();
			reject(new Error(`Shard ${shard.id} disconnected`));
		};
		shard.on('dispatch', listener);
		shard.on('status', onStatus);
		arm();
		send();
	});

/**
 * @see https://discord.com/developers/docs/events/gateway-events#request-guild-members
 */
export const requestGuildMembers = (
	shard: Shard,
	options: RequestGuildMembersOptions,
	timeout = 30_000,
): Promise<GuildMembersResult> => {
	if ('query' in options && options.query === '' && (shard.intents & GatewayIntents.GUILD_MEMBERS) === 0)
		return Promise.reject(new Error('Requesting every member needs the GUILD_MEMBERS intent'));
	const nonce = options.nonce ?? randomUUID().replaceAll('-', '');
	const result: GuildMembersResult = { members: [], presences: [], not_found: [] };
	return collect<GuildMembersResult>(
		shard,
		timeout,
		(payload, resolve) => {
			if (payload.t !== 'GUILD_MEMBERS_CHUNK' || payload.d.nonce !== nonce) return false;
			const chunk = payload.d;
			for (const member of chunk.members) result.members.push(member);
			if (chunk.presences)
				for (const presence of chunk.presences) result.presences.push(presence as GatewayPresenceUpdate);
			if (chunk.not_found) for (const id of chunk.not_found) result.not_found.push(String(id));
			if (chunk.chunk_index + 1 >= chunk.chunk_count) resolve(result);
			return true;
		},
		() => {
			shard.send({
				op: GatewayOpcodes.REQUEST_GUILD_MEMBERS,
				d: { ...options, nonce } as GatewayRequestGuildMembersData,
			});
		},
	);
};

/**
 * Resolves with the sounds of every requested guild.
 * @see https://discord.com/developers/docs/events/gateway-events#request-soundboard-sounds
 */
export const requestSoundboardSounds = (
	shard: Shard,
	guildIds: string[],
	timeout = 30_000,
): Promise<Map<string, Loose<APISoundboardSound>[]>> => {
	const pending = new Set(guildIds);
	const result = new Map<string, Loose<APISoundboardSound>[]>();
	return collect<Map<string, Loose<APISoundboardSound>[]>>(
		shard,
		timeout,
		(payload, resolve) => {
			if (payload.t !== 'SOUNDBOARD_SOUNDS' || !pending.has(payload.d.guild_id)) return false;
			pending.delete(payload.d.guild_id);
			result.set(payload.d.guild_id, payload.d.soundboard_sounds);
			if (pending.size === 0) resolve(result);
			return true;
		},
		() => {
			shard.send({ op: GatewayOpcodes.REQUEST_SOUNDBOARD_SOUNDS, d: { guild_ids: guildIds } });
		},
	);
};

/**
 * @see https://discord.com/developers/docs/events/gateway-events#request-channel-info
 */
export const requestChannelInfo = (
	shard: Shard,
	data: Loose<GatewayRequestChannelInfoData>,
	timeout = 30_000,
): Promise<Loose<GatewayChannelInfoDispatchData>> =>
	collect<Loose<GatewayChannelInfoDispatchData>>(
		shard,
		timeout,
		(payload, resolve) => {
			if (payload.t !== 'CHANNEL_INFO' || payload.d.guild_id !== data.guild_id) return false;
			resolve(payload.d);
			return true;
		},
		() => {
			shard.send({ op: GatewayOpcodes.REQUEST_CHANNEL_INFO, d: data });
		},
	);
