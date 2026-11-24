/**
 * @see https://discord.com/developers/docs/topics/oauth2#shared-resources-oauth2-scopes
 */
export const OAuth2Scopes = {
	/** Fetch data from a user's "Now Playing/Recently Played" list. Not currently available for apps. */
	ACTIVITIES_READ: 'activities.read',
	/** Update a user's activity. Not currently available for apps. */
	ACTIVITIES_WRITE: 'activities.write',
	/** Read build data for a user's applications. */
	APPLICATIONS_BUILDS_READ: 'applications.builds.read',
	/** Upload/update builds for a user's applications. Only available to approved partners. */
	APPLICATIONS_BUILDS_UPLOAD: 'applications.builds.upload',
	/** Add commands to a guild. Included by default with the `bot` scope. */
	APPLICATIONS_COMMANDS: 'applications.commands',
	/** Update the app's commands using a Bearer token. Client credentials grant only. */
	APPLICATIONS_COMMANDS_UPDATE: 'applications.commands.update',
	/** Update permissions for the app's commands in a guild a user has permissions to. */
	APPLICATIONS_COMMANDS_PERMISSIONS_UPDATE: 'applications.commands.permissions.update',
	/** Read entitlements for a user's applications. */
	APPLICATIONS_ENTITLEMENTS: 'applications.entitlements',
	/** Read and update store data (SKUs, store listings, achievements, etc.) for a user's applications. */
	APPLICATIONS_STORE_UPDATE: 'applications.store.update',
	/** Puts the bot in the user's selected guild by default. */
	BOT: 'bot',
	/** Allows `/users/@me/connections` to return linked third-party accounts. */
	CONNECTIONS: 'connections',
	/** See information about the user's DMs and group DMs. Only available to approved partners. */
	DM_CHANNELS_READ: 'dm_channels.read',
	/** Enables `/users/@me` to return an `email`. */
	EMAIL: 'email',
	/** Join users to a group DM. */
	GDM_JOIN: 'gdm.join',
	/** Allows `/users/@me/guilds` to return basic information about all of a user's guilds. */
	GUILDS: 'guilds',
	/** Allows `/guilds/{guild.id}/members/{user.id}` to be used for joining users to a guild. */
	GUILDS_JOIN: 'guilds.join',
	/** Allows `/users/@me/guilds/{guild.id}/member` to return a user's member information in a guild. */
	GUILDS_MEMBERS_READ: 'guilds.members.read',
	/** Allows `/users/@me` without `email`. */
	IDENTIFY: 'identify',
	/** Read a user's Nitro subscription type. Only available to approved partners. */
	IDENTIFY_PREMIUM: 'identify.premium',
	/** For local RPC server API access, read messages from all client channels. */
	MESSAGES_READ: 'messages.read',
	/** Access a user's friends list, pending requests, and blocked users. Part of the Social SDK. */
	RELATIONSHIPS_READ: 'relationships.read',
	/** Update a user's connection and metadata for the app. */
	ROLE_CONNECTIONS_WRITE: 'role_connections.write',
	/** For local RPC server access, control a user's local Discord client. Only available to approved partners. */
	RPC: 'rpc',
	/** For local RPC server access, update a user's activity. Only available to approved partners. */
	RPC_ACTIVITIES_WRITE: 'rpc.activities.write',
	/** For local RPC server access, receive notifications pushed to the user. Only available to approved partners. */
	RPC_NOTIFICATIONS_READ: 'rpc.notifications.read',
	/** For local RPC server access, read a user's voice settings and listen for voice events. Only available to approved partners. */
	RPC_VOICE_READ: 'rpc.voice.read',
	/** For local RPC server access, update a user's voice settings. Only available to approved partners. */
	RPC_VOICE_WRITE: 'rpc.voice.write',
	/** Connect to voice on user's behalf and see all the voice members. Only available to approved partners. */
	VOICE: 'voice',
	/** Generates a webhook that is returned in the OAuth token response for authorization code grants. */
	WEBHOOK_INCOMING: 'webhook.incoming',
} as const;

export type OAuth2Scope = (typeof OAuth2Scopes)[keyof typeof OAuth2Scopes];
