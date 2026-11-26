import { EmbedBuilder, flagNames, Permissions, timestamp, userMention } from 'smolcord';

export const Colors = { Red: 0xed4245, Yellow: 0xfee75c, Green: 0x57f287, Blurple: 0x5865f2 } as const;

export const logEmbed = (title: string, color: number): EmbedBuilder =>
	new EmbedBuilder().setTitle(title).setColor(color).setTimestamp();

export const userField = (userId: string): { name: string; value: string; inline: boolean } => ({
	name: 'User',
	value: `${userMention(userId)} (${userId})`,
	inline: true,
});

export const whenField = (date: number | Date = Date.now()): { name: string; value: string; inline: boolean } => ({
	name: 'When',
	value: timestamp(date, 'R'),
	inline: true,
});

/** Human readable list of permissions added and removed between two bitfields. */
export const permissionDiff = (before: string, after: string): string => {
	const old = BigInt(before);
	const now = BigInt(after);
	const added = flagNames(now & ~old, Permissions).map((name) => `+ ${name}`);
	const removed = flagNames(old & ~now, Permissions).map((name) => `- ${name}`);
	return `\`\`\`diff\n${[...added, ...removed].join('\n') || 'no change'}\n\`\`\``;
};

export const truncate = (text: string, max = 1024): string => (text.length > max ? `${text.slice(0, max - 1)}…` : text);
