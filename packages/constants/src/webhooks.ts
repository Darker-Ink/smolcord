/**
 * @see https://discord.com/developers/docs/resources/webhook#webhook-object-webhook-types
 */
export const WebhookTypes = {
	/** Incoming Webhooks can post messages to channels with a generated token. */
	INCOMING: 1,
	/** Internal webhooks used with Channel Following to post new messages into channels. */
	CHANNEL_FOLLOWER: 2,
	/** Webhooks used with Interactions. */
	APPLICATION: 3,
} as const;

export type WebhookType = (typeof WebhookTypes)[keyof typeof WebhookTypes];
