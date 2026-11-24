/**
 * @see https://discord.com/developers/docs/components/reference#component-object-component-types
 */
export const ComponentTypes = {
	/** Container to display a row of interactive components. */
	ACTION_ROW: 1,
	BUTTON: 2,
	/** Select menu for picking from defined text options. */
	STRING_SELECT: 3,
	TEXT_INPUT: 4,
	USER_SELECT: 5,
	ROLE_SELECT: 6,
	/** Select menu for mentionables (users and roles). */
	MENTIONABLE_SELECT: 7,
	CHANNEL_SELECT: 8,
	/** Container to display text alongside an accessory component. */
	SECTION: 9,
	/** Markdown text. */
	TEXT_DISPLAY: 10,
	/** Small image that can be used as an accessory. */
	THUMBNAIL: 11,
	/** Display images and other media. */
	MEDIA_GALLERY: 12,
	/** Displays an attached file. */
	FILE: 13,
	/** Component to add vertical padding between other components. */
	SEPARATOR: 14,
	/** Container that visually groups a set of components. */
	CONTAINER: 17,
	/** Container associating a label and description with a component. */
	LABEL: 18,
	/** Component for uploading files. */
	FILE_UPLOAD: 19,
	/** Single-choice set of options. */
	RADIO_GROUP: 21,
	/** Multi-selectable group of checkboxes. */
	CHECKBOX_GROUP: 22,
	/** Single checkbox for yes/no choice. */
	CHECKBOX: 23,
} as const;

export type ComponentType = (typeof ComponentTypes)[keyof typeof ComponentTypes];

/**
 * @see https://discord.com/developers/docs/components/reference#button-button-styles
 */
export const ButtonStyles = {
	/** The most important or recommended action in a group of options. Requires `custom_id`. */
	PRIMARY: 1,
	/** Alternative or supporting actions. Requires `custom_id`. */
	SECONDARY: 2,
	/** Positive confirmation or completion actions. Requires `custom_id`. */
	SUCCESS: 3,
	/** An action with irreversible consequences. Requires `custom_id`. */
	DANGER: 4,
	/** Navigates to a URL. Requires `url`. */
	LINK: 5,
	/** Purchase. Requires `sku_id`. */
	PREMIUM: 6,
} as const;

export type ButtonStyle = (typeof ButtonStyles)[keyof typeof ButtonStyles];

/**
 * @see https://discord.com/developers/docs/components/reference#text-input-text-input-styles
 */
export const TextInputStyles = {
	/** Single-line input. */
	SHORT: 1,
	/** Multi-line input. */
	PARAGRAPH: 2,
} as const;

export type TextInputStyle = (typeof TextInputStyles)[keyof typeof TextInputStyles];

/**
 * @see https://discord.com/developers/docs/components/reference#separator-separator-structure
 * @see https://docs.discord.food/resources/components#separator-spacing-type
 */
export const SeparatorSpacingSizes = {
	SMALL: 1,
	LARGE: 2,
} as const;

export type SeparatorSpacingSize = (typeof SeparatorSpacingSizes)[keyof typeof SeparatorSpacingSizes];

/**
 * @see https://discord.com/developers/docs/components/reference#user-select-select-default-value-structure
 */
export const SelectDefaultValueTypes = {
	USER: 'user',
	ROLE: 'role',
	CHANNEL: 'channel',
} as const;

export type SelectDefaultValueType = (typeof SelectDefaultValueTypes)[keyof typeof SelectDefaultValueTypes];

/**
 * @see https://discord.com/developers/docs/components/reference#unfurled-media-item-unfurled-media-item-flags
 */
export const UnfurledMediaItemFlags = {
	IS_ANIMATED: 1 << 0,
} as const;

/**
 * @see https://discord.com/developers/docs/components/reference#unfurled-media-item-content-scan-metadata-flags
 */
export const ContentScanMetadataFlags = {
	/** This media was flagged as explicit by Discord's content scanning. */
	IS_EXPLICIT_CONTENT: 1 << 0,
	/** This media was flagged as gore by Discord's content scanning. */
	IS_GORE_CONTENT: 1 << 1,
	/** This media was flagged as self-harm by Discord's content scanning. */
	IS_SELF_HARM_CONTENT: 1 << 2,
} as const;
