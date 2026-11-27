import type { Loose } from '@smolcord/runtime';
import type {
	GatewayGuildCreateDispatchData,
	GatewayGuildDeleteDispatchData,
	GatewayGuildModifyDispatchData,
} from 'discord-api-types/v10';
import type { Cache, CachedGuild } from '../cache.ts';
import type { MaybePromise } from '../stores/types.ts';
import { all, chain } from './helpers.ts';
import { setMember } from './members.ts';
import type { Handlers } from './types.ts';

const createGuild = (cache: Cache<boolean>, data: Loose<GatewayGuildCreateDispatchData>) => {
	if ((data as { unavailable?: boolean }).unavailable) return undefined;
	const {
		channels,
		threads,
		members,
		roles,
		emojis,
		stickers,
		voice_states,
		presences,
		stage_instances,
		guild_scheduled_events,
		soundboard_sounds,
		...guild
	} = data;
	const id = guild.id;
	const writes: MaybePromise<unknown>[] = [cache.guilds?.set(id, guild)];
	const push = (value: MaybePromise<unknown>) => {
		if (value instanceof Promise) writes.push(value);
	};

	if (cache.channels) {
		for (const channel of channels) push(cache.channels.set(id, channel.id, channel));
		for (const thread of threads) push(cache.channels.set(id, thread.id, thread));
	}
	if (cache.roles) for (const role of roles) push(cache.roles.set(id, role.id, role));
	if (cache.members || cache.users) for (const member of members) push(setMember(cache, id, member));
	if (cache.emojis) for (const emoji of emojis) if (emoji.id) push(cache.emojis.set(id, emoji.id, emoji));
	if (cache.stickers) for (const sticker of stickers ?? []) push(cache.stickers.set(id, sticker.id, sticker));
	if (cache.voiceStates) for (const state of voice_states) push(cache.voiceStates.set(id, state.user_id, state));
	if (cache.presences) for (const presence of presences) push(cache.presences.set(id, presence.user.id, presence));
	if (cache.stageInstances) for (const stage of stage_instances) push(cache.stageInstances.set(id, stage.id, stage));
	if (cache.scheduledEvents)
		for (const event of guild_scheduled_events) push(cache.scheduledEvents.set(id, event.id, event));
	if (cache.soundboardSounds)
		for (const sound of soundboard_sounds) push(cache.soundboardSounds.set(id, sound.sound_id, sound));
	return all(writes);
};

const deleteGuild = (cache: Cache<boolean>, id: string) =>
	all(
		[
			cache.channels,
			cache.roles,
			cache.members,
			cache.emojis,
			cache.stickers,
			cache.voiceStates,
			cache.presences,
			cache.stageInstances,
			cache.scheduledEvents,
			cache.soundboardSounds,
		].map((store) => store?.clear(id)),
	);

export const guildHandlers: Handlers = {
	GUILD_CREATE: createGuild,
	GUILD_UPDATE: (cache, data: Loose<GatewayGuildModifyDispatchData>) => {
		const guilds = cache.guilds;
		if (!guilds) return undefined;
		const { roles, emojis, stickers, ...guild } = data;
		return chain(guilds.get(data.id), (old) =>
			chain(guilds.set(data.id, (old ? { ...old, ...guild } : guild) as CachedGuild), () => old),
		);
	},
	GUILD_DELETE: (cache, data: Loose<GatewayGuildDeleteDispatchData>) => {
		const guilds = cache.guilds;
		if (!data.unavailable)
			return chain(guilds?.get(data.id), (old) =>
				chain(all([guilds?.delete(data.id), deleteGuild(cache, data.id)]), () => old),
			);
		if (!guilds) return undefined;
		return chain(guilds.get(data.id), (old) =>
			old ? chain(guilds.set(data.id, { ...old, unavailable: true }), () => old) : old,
		);
	},
};
