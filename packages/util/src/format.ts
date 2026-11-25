/**
 * @see https://discord.com/developers/docs/reference#message-formatting-timestamp-styles
 */
export type TimestampStyle = 't' | 'T' | 'd' | 'D' | 'f' | 'F' | 'R';

/**
 * @see https://discord.com/developers/docs/reference#message-formatting
 */
export const userMention = (userId: string): string => `<@${userId}>`;

export const channelMention = (channelId: string): string => `<#${channelId}>`;

export const roleMention = (roleId: string): string => `<@&${roleId}>`;

export const commandMention = (name: string, commandId: string): string => `</${name}:${commandId}>`;

export const customEmoji = (name: string, emojiId: string, animated = false): string =>
	`<${animated ? 'a' : ''}:${name}:${emojiId}>`;

export const timestamp = (time: number | Date, style?: TimestampStyle): string =>
	`<t:${Math.floor(Number(time) / 1000)}${style ? `:${style}` : ''}>`;

export const escapeMarkdown = (text: string): string => text.replace(/[\\*_~`|>#[\]()-]/g, '\\$&');
