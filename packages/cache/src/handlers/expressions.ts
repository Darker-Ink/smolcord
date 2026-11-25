import type { Loose } from '@smolcord/runtime';
import type {
	APISoundboardSound,
	GatewayGuildEmojisUpdateDispatchData,
	GatewayGuildSoundboardSoundDeleteDispatchData,
	GatewayGuildSoundboardSoundsUpdateDispatchData,
	GatewayGuildStickersUpdateDispatchData,
	GatewaySoundboardSoundsDispatchData,
} from 'discord-api-types/v10';
import { replaceScope, replaceScoped } from './helpers.ts';
import type { Handlers } from './types.ts';

export const expressionHandlers: Handlers = {
	GUILD_EMOJIS_UPDATE: (cache, data: Loose<GatewayGuildEmojisUpdateDispatchData>) =>
		replaceScope(cache.emojis, data.guild_id, data.emojis, (emoji) => emoji.id),
	GUILD_STICKERS_UPDATE: (cache, data: Loose<GatewayGuildStickersUpdateDispatchData>) =>
		replaceScope(cache.stickers, data.guild_id, data.stickers, (sticker) => sticker.id),
	GUILD_SOUNDBOARD_SOUND_CREATE: (cache, data: Loose<APISoundboardSound>) =>
		data.guild_id ? cache.soundboardSounds?.set(data.guild_id, data.sound_id, data) : undefined,
	GUILD_SOUNDBOARD_SOUND_UPDATE: (cache, data: Loose<APISoundboardSound>) =>
		data.guild_id ? replaceScoped(cache.soundboardSounds, data.guild_id, data.sound_id, data) : undefined,
	GUILD_SOUNDBOARD_SOUND_DELETE: (cache, data: Loose<GatewayGuildSoundboardSoundDeleteDispatchData>) =>
		cache.soundboardSounds?.delete(data.guild_id, data.sound_id),
	GUILD_SOUNDBOARD_SOUNDS_UPDATE: (cache, data: Loose<GatewayGuildSoundboardSoundsUpdateDispatchData>) =>
		replaceScope(cache.soundboardSounds, data.guild_id, data.soundboard_sounds, (sound) => sound.sound_id),
	SOUNDBOARD_SOUNDS: (cache, data: Loose<GatewaySoundboardSoundsDispatchData>) =>
		replaceScope(cache.soundboardSounds, data.guild_id, data.soundboard_sounds, (sound) => sound.sound_id),
};
