/**
 * @see https://discord.com/developers/docs/reference#api-versioning
 */
export const APIVersion = 10;

export const APIBaseURL = 'https://discord.com/api';

/**
 * @see https://discord.com/developers/docs/reference#image-formatting
 */
export const CDNBaseURL = 'https://cdn.discordapp.com';

/**
 * Milliseconds since the Unix epoch of the first second of 2015, the start of snowflake timestamps.
 * @see https://discord.com/developers/docs/reference#snowflakes
 */
export const DiscordEpoch = 1420070400000;

/**
 * @see https://discord.com/developers/docs/reference#image-formatting-image-formats
 */
export const ImageFormats = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif'] as const;

export const ImageSizes = [16, 32, 64, 128, 256, 512, 1024, 2048, 4096] as const;
