/**
 * @see https://discord.com/developers/docs/resources/sticker#sticker-object-sticker-types
 */
export const StickerTypes = {
	/** An official sticker in a pack. */
	STANDARD: 1,
	/** A sticker uploaded to a guild for the guild's members. */
	GUILD: 2,
} as const;

export type StickerType = (typeof StickerTypes)[keyof typeof StickerTypes];

/**
 * @see https://discord.com/developers/docs/resources/sticker#sticker-object-sticker-format-types
 */
export const StickerFormatTypes = {
	PNG: 1,
	APNG: 2,
	LOTTIE: 3,
	GIF: 4,
} as const;

export type StickerFormatType = (typeof StickerFormatTypes)[keyof typeof StickerFormatTypes];
