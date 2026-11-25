import { CDNBaseURL } from '@smolcord/constants';

export type ImageFormat = 'png' | 'jpg' | 'jpeg' | 'webp' | 'gif' | 'avif';

export interface ImageOptions {
	/** Power of two between 16 and 4096. */
	size?: number;
	/** Defaults to `webp`, animated hashes stay animated unless a static format is given. */
	format?: ImageFormat;
}

/**
 * @see https://discord.com/developers/docs/reference#image-formatting
 */
export const cdnURL = (path: string, hash: string | null, options: ImageOptions = {}): string => {
	const animated = hash?.startsWith('a_') ?? false;
	const format = options.format ?? 'webp';
	const params = new URLSearchParams();
	if (options.size) params.set('size', String(options.size));
	if (animated && format === 'webp') params.set('animated', 'true');
	const query = params.size > 0 ? `?${params.toString()}` : '';
	return `${CDNBaseURL}/${path}${hash === null ? '' : `/${hash}`}.${format}${query}`;
};

export const userAvatarURL = (userId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`avatars/${userId}`, hash, options);

/**
 * @see https://discord.com/developers/docs/reference#image-formatting-cdn-endpoints
 */
export const defaultAvatarURL = (userId: string): string =>
	`${CDNBaseURL}/embed/avatars/${Number((BigInt(userId) >> 22n) % 6n)}.png`;

export const memberAvatarURL = (guildId: string, userId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`guilds/${guildId}/users/${userId}/avatars`, hash, options);

export const memberBannerURL = (guildId: string, userId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`guilds/${guildId}/users/${userId}/banners`, hash, options);

export const userBannerURL = (userId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`banners/${userId}`, hash, options);

export const guildIconURL = (guildId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`icons/${guildId}`, hash, options);

export const guildSplashURL = (guildId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`splashes/${guildId}`, hash, options);

export const guildDiscoverySplashURL = (guildId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`discovery-splashes/${guildId}`, hash, options);

export const guildBannerURL = (guildId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`banners/${guildId}`, hash, options);

export const roleIconURL = (roleId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`role-icons/${roleId}`, hash, options);

export const emojiURL = (emojiId: string, options?: ImageOptions): string => cdnURL(`emojis/${emojiId}`, null, options);

export const stickerURL = (stickerId: string, format: 'png' | 'gif' | 'json' = 'png'): string =>
	format === 'gif'
		? `https://media.discordapp.net/stickers/${stickerId}.gif`
		: `${CDNBaseURL}/stickers/${stickerId}.${format}`;

export const applicationIconURL = (applicationId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`app-icons/${applicationId}`, hash, options);

export const scheduledEventCoverURL = (eventId: string, hash: string, options?: ImageOptions): string =>
	cdnURL(`guild-events/${eventId}`, hash, options);

export const avatarDecorationURL = (asset: string): string => `${CDNBaseURL}/avatar-decoration-presets/${asset}.png`;
