import type {
	APIChannel,
	APIGuildMember,
	APIUser,
	GatewayChannelPinsUpdateDispatchData,
	GatewayGuildCreateDispatchData,
	GatewayGuildDeleteDispatchData,
	GatewayGuildEmojisUpdateDispatchData,
	GatewayGuildMemberAddDispatchData,
	GatewayGuildMemberRemoveDispatchData,
	GatewayGuildMembersChunkDispatchData,
	GatewayGuildMemberUpdateDispatchData,
	GatewayGuildModifyDispatchData,
	GatewayGuildRoleDeleteDispatchData,
	GatewayGuildRoleModifyDispatchData,
	GatewayGuildStickersUpdateDispatchData,
	GatewayMessageCreateDispatchData,
	GatewayMessageDeleteBulkDispatchData,
	GatewayMessageDeleteDispatchData,
	GatewayMessageUpdateDispatchData,
	GatewayPresenceUpdateDispatchData,
	GatewayReadyDispatchData,
	GatewayThreadDeleteDispatchData,
	GatewayThreadListSyncDispatchData,
	GatewayVoiceStateUpdateDispatchData,
} from 'discord-api-types/v10';
import type { Cache, CachedGuild } from './cache.ts';
import { then } from './store.ts';
import type { MaybePromise } from './store.ts';

export type Handler = (cache: Cache<boolean>, data: never) => unknown;

const DM_SCOPE = '@me';

const all = (values: MaybePromise<unknown>[]): MaybePromise<unknown> =>
	values.some((value) => value instanceof Promise) ? Promise.all(values) : undefined;

const setChannel = (cache: Cache<boolean>, channel: APIChannel & { guild_id?: string }) =>
	cache.channels?.set(channel.guild_id ?? DM_SCOPE, channel.id, channel);

const deleteChannel = (cache: Cache<boolean>, data: { id: string; guild_id?: string }) =>
	cache.channels?.delete(data.guild_id ?? DM_SCOPE, data.id);

const setMember = (cache: Cache<boolean>, guildId: string, member: APIGuildMember) => {
	const user = member.user;
	return all([cache.users?.set(user.id, user), cache.members?.set(guildId, user.id, member)]);
};

const updateMember = (cache: Cache<boolean>, data: GatewayGuildMemberUpdateDispatchData) => {
	const user = cache.users?.set(data.user.id, data.user);
	const members = cache.members;
	if (!members) return then(user, () => undefined);
	return then(members.get(data.guild_id, data.user.id), (old) =>
		then(
			all([user, members.set(data.guild_id, data.user.id, (old ? { ...old, ...data } : data) as APIGuildMember)]),
			() => old,
		),
	);
};

const deleteGuild = (cache: Cache<boolean>, id: string) => {
	const scopes = [
		cache.channels,
		cache.roles,
		cache.members,
		cache.emojis,
		cache.stickers,
		cache.voiceStates,
		cache.presences,
	];
	return all([cache.guilds?.delete(id), ...scopes.map((store) => store?.clear(id))]);
};

const createGuild = (cache: Cache<boolean>, data: GatewayGuildCreateDispatchData) => {
	if ((data as { unavailable?: boolean }).unavailable) return undefined;
	const { channels, threads, members, roles, emojis, stickers, voice_states, presences, ...guild } = data;
	const id = guild.id;
	const writes: MaybePromise<unknown>[] = [cache.guilds?.set(id, guild)];
	if (cache.channels) {
		for (const channel of channels) writes.push(cache.channels.set(id, channel.id, channel));
		for (const thread of threads) writes.push(cache.channels.set(id, thread.id, thread));
	}
	if (cache.roles) for (const role of roles) writes.push(cache.roles.set(id, role.id, role));
	for (const member of members) writes.push(setMember(cache, id, member));
	if (cache.emojis) for (const emoji of emojis) if (emoji.id) writes.push(cache.emojis.set(id, emoji.id, emoji));
	if (cache.stickers) for (const sticker of stickers ?? []) writes.push(cache.stickers.set(id, sticker.id, sticker));
	if (cache.voiceStates)
		for (const state of voice_states) writes.push(cache.voiceStates.set(id, state.user_id, state));
	if (cache.presences)
		for (const presence of presences) writes.push(cache.presences.set(id, presence.user.id, presence));
	return all(writes);
};

const replaceScope = (
	store: Cache<boolean>['emojis'] | Cache<boolean>['stickers'],
	guildId: string,
	values: { id: string | null }[],
) => {
	if (!store) return undefined;
	return then(store.list(guildId), (old) =>
		then(store.clear(guildId), () =>
			then(
				all(values.map((value) => (value.id ? store.set(guildId, value.id, value as never) : undefined))),
				() => old,
			),
		),
	);
};

/**
 * Default dispatch handlers. Each returns the previous value where there is one.
 */
export const handlers: Record<string, Handler> = {
	READY: (cache, data: GatewayReadyDispatchData) => cache.users?.set(data.user.id, data.user),
	USER_UPDATE: (cache, data: APIUser) => {
		const users = cache.users;
		if (!users) return undefined;
		return then(users.get(data.id), (old) => then(users.set(data.id, data), () => old));
	},

	GUILD_CREATE: createGuild,
	GUILD_UPDATE: (cache, data: GatewayGuildModifyDispatchData) => {
		const guilds = cache.guilds;
		if (!guilds) return undefined;
		return then(guilds.get(data.id), (old) => {
			const { roles, emojis, stickers, ...guild } = data;
			return then(guilds.set(data.id, (old ? { ...old, ...guild } : guild) as CachedGuild), () => old);
		});
	},
	GUILD_DELETE: (cache, data: GatewayGuildDeleteDispatchData) => {
		const guilds = cache.guilds;
		if (!data.unavailable) return then(guilds?.get(data.id), (old) => then(deleteGuild(cache, data.id), () => old));
		if (!guilds) return undefined;
		return then(guilds.get(data.id), (old) =>
			old ? then(guilds.set(data.id, { ...old, unavailable: true }), () => old) : old,
		);
	},

	GUILD_ROLE_CREATE: (cache, data: GatewayGuildRoleModifyDispatchData) =>
		cache.roles?.set(data.guild_id, data.role.id, data.role),
	GUILD_ROLE_UPDATE: (cache, data: GatewayGuildRoleModifyDispatchData) => {
		const roles = cache.roles;
		if (!roles) return undefined;
		return then(roles.get(data.guild_id, data.role.id), (old) =>
			then(roles.set(data.guild_id, data.role.id, data.role), () => old),
		);
	},
	GUILD_ROLE_DELETE: (cache, data: GatewayGuildRoleDeleteDispatchData) =>
		cache.roles?.delete(data.guild_id, data.role_id),

	CHANNEL_CREATE: setChannel,
	CHANNEL_UPDATE: (cache, data: APIChannel & { guild_id?: string }) => {
		const channels = cache.channels;
		if (!channels) return undefined;
		return then(channels.get(data.guild_id ?? DM_SCOPE, data.id), (old) =>
			then(setChannel(cache, data), () => old),
		);
	},
	CHANNEL_DELETE: deleteChannel,
	CHANNEL_PINS_UPDATE: (cache, data: GatewayChannelPinsUpdateDispatchData) => {
		const channels = cache.channels;
		if (!channels) return undefined;
		const scope = data.guild_id ?? DM_SCOPE;
		return then(channels.get(scope, data.channel_id), (old) => {
			if (old)
				return then(
					channels.set(scope, data.channel_id, {
						...old,
						last_pin_timestamp: data.last_pin_timestamp ?? null,
					} as APIChannel),
					() => old,
				);
		});
	},
	THREAD_CREATE: setChannel,
	THREAD_UPDATE: (cache, data: APIChannel & { guild_id?: string }) => {
		const channels = cache.channels;
		if (!channels) return undefined;
		return then(channels.get(data.guild_id ?? DM_SCOPE, data.id), (old) =>
			then(setChannel(cache, data), () => old),
		);
	},
	THREAD_DELETE: (cache, data: GatewayThreadDeleteDispatchData) => deleteChannel(cache, data),
	THREAD_LIST_SYNC: (cache, data: GatewayThreadListSyncDispatchData) =>
		all(data.threads.map((thread) => cache.channels?.set(data.guild_id, thread.id, thread))),

	GUILD_MEMBER_ADD: (cache, data: GatewayGuildMemberAddDispatchData) => setMember(cache, data.guild_id, data),
	GUILD_MEMBER_UPDATE: updateMember,
	GUILD_MEMBER_REMOVE: (cache, data: GatewayGuildMemberRemoveDispatchData) =>
		cache.members?.delete(data.guild_id, data.user.id),
	GUILD_MEMBERS_CHUNK: (cache, data: GatewayGuildMembersChunkDispatchData) =>
		all([
			...data.members.map((member) => setMember(cache, data.guild_id, member)),
			...(data.presences ?? []).map((presence) =>
				cache.presences?.set(data.guild_id, presence.user.id, presence as never),
			),
		]),

	GUILD_EMOJIS_UPDATE: (cache, data: GatewayGuildEmojisUpdateDispatchData) =>
		replaceScope(cache.emojis, data.guild_id, data.emojis),
	GUILD_STICKERS_UPDATE: (cache, data: GatewayGuildStickersUpdateDispatchData) =>
		replaceScope(cache.stickers, data.guild_id, data.stickers),

	VOICE_STATE_UPDATE: (cache, data: GatewayVoiceStateUpdateDispatchData) => {
		const states = cache.voiceStates;
		if (!states || !data.guild_id) return undefined;
		const guildId = data.guild_id;
		return then(states.get(guildId, data.user_id), (old) => {
			const write =
				data.channel_id === null
					? states.delete(guildId, data.user_id)
					: states.set(guildId, data.user_id, data);
			return then(write, () => old);
		});
	},
	PRESENCE_UPDATE: (cache, data: GatewayPresenceUpdateDispatchData) => {
		const presences = cache.presences;
		if (!presences) return undefined;
		return then(presences.get(data.guild_id, data.user.id), (old) =>
			then(presences.set(data.guild_id, data.user.id, data), () => old),
		);
	},

	MESSAGE_CREATE: (cache, data: GatewayMessageCreateDispatchData) =>
		cache.messages?.set(data.channel_id, data.id, data),
	MESSAGE_UPDATE: (cache, data: GatewayMessageUpdateDispatchData) => {
		const messages = cache.messages;
		if (!messages) return undefined;
		return then(messages.get(data.channel_id, data.id), (old) =>
			then(messages.set(data.channel_id, data.id, old ? { ...old, ...data } : data), () => old),
		);
	},
	MESSAGE_DELETE: (cache, data: GatewayMessageDeleteDispatchData) => cache.messages?.delete(data.channel_id, data.id),
	MESSAGE_DELETE_BULK: (cache, data: GatewayMessageDeleteBulkDispatchData) =>
		all(data.ids.map((id) => cache.messages?.delete(data.channel_id, id))),
};
