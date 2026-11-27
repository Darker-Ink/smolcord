// Realistic payloads, ids are unique per packet so caches can't short circuit.
let next = 1_100_000_000_000_000_000n;
const id = () => String(next++);
const now = new Date('2026-01-01T00:00:00.000Z').toISOString();

export const SELF_ID = '1000000000000000001';
export const SETUP_GUILD_ID = '1000000000000000002';
export const SETUP_CHANNEL_ID = '1000000000000000003';

const user = (userId = id()) => ({
	id: userId,
	username: `user${userId.slice(-6)}`,
	discriminator: '0',
	global_name: 'Some User',
	avatar: 'a_1269e74af4df7417b13759eae50c83dc',
	public_flags: 64,
	flags: 64,
	bot: false,
	banner: null,
	accent_color: null,
	avatar_decoration_data: null,
	collectibles: null,
	primary_guild: null,
});

const role = (guildId: string, roleId = id(), position = 1) => ({
	id: roleId,
	name: roleId === guildId ? '@everyone' : `role ${position}`,
	color: 3447003,
	colors: { primary_color: 3447003, secondary_color: null, tertiary_color: null },
	hoist: true,
	icon: null,
	unicode_emoji: null,
	position,
	permissions: '2251799813685247',
	managed: false,
	mentionable: false,
	flags: 0,
});

const channel = (guildId: string, channelId = id(), position = 0) => ({
	id: channelId,
	guild_id: guildId,
	type: 0,
	name: `channel-${position}`,
	position,
	topic: 'A topic that is a little bit long so payloads look like real ones',
	nsfw: false,
	rate_limit_per_user: 0,
	parent_id: null,
	last_message_id: id(),
	permission_overwrites: [
		{ id: guildId, type: 0, allow: '0', deny: '1024' },
		{ id: id(), type: 0, allow: '3072', deny: '0' },
	],
	flags: 0,
});

const member = (guildId: string, roles: string[]) => ({
	user: user(),
	nick: null,
	avatar: null,
	banner: null,
	roles,
	joined_at: now,
	premium_since: null,
	deaf: false,
	mute: false,
	flags: 0,
	pending: false,
	communication_disabled_until: null,
	guild_id: guildId,
});

/** A mid sized guild: 50 channels, 30 roles, 100 members, 20 emojis. */
export const guild = (guildId = id(), channelId = id()) => {
	const roles = [role(guildId, guildId, 0), ...Array.from({ length: 29 }, (_, i) => role(guildId, id(), i + 1))];
	return {
		id: guildId,
		name: 'A Benchmark Guild',
		icon: '1269e74af4df7417b13759eae50c83dc',
		splash: null,
		discovery_splash: null,
		owner_id: SELF_ID,
		afk_channel_id: null,
		afk_timeout: 300,
		verification_level: 1,
		default_message_notifications: 1,
		explicit_content_filter: 2,
		features: ['COMMUNITY', 'NEWS', 'WELCOME_SCREEN_ENABLED'],
		mfa_level: 1,
		application_id: null,
		system_channel_id: channelId,
		system_channel_flags: 0,
		rules_channel_id: channelId,
		max_members: 500000,
		vanity_url_code: null,
		description: null,
		banner: null,
		premium_tier: 1,
		premium_subscription_count: 3,
		preferred_locale: 'en-US',
		public_updates_channel_id: channelId,
		nsfw_level: 0,
		premium_progress_bar_enabled: false,
		safety_alerts_channel_id: null,
		joined_at: now,
		large: false,
		unavailable: false,
		member_count: 100,
		lazy: true,
		roles,
		emojis: Array.from({ length: 20 }, (_, i) => ({
			id: id(),
			name: `emoji${i}`,
			roles: [],
			require_colons: true,
			managed: false,
			animated: false,
			available: true,
		})),
		stickers: [],
		channels: [
			channel(guildId, channelId, 0),
			...Array.from({ length: 49 }, (_, i) => channel(guildId, id(), i + 1)),
		],
		threads: [],
		members: Array.from({ length: 100 }, () => member(guildId, [roles[1]!.id, roles[2]!.id])),
		voice_states: [],
		presences: [],
		stage_instances: [],
		guild_scheduled_events: [],
		soundboard_sounds: [],
	};
};

/** A normal guild message with a member, a mention and an embed. */
export const message = () => {
	const author = user();
	return {
		id: id(),
		type: 0,
		channel_id: SETUP_CHANNEL_ID,
		guild_id: SETUP_GUILD_ID,
		author,
		member: {
			roles: [],
			nick: null,
			avatar: null,
			joined_at: now,
			deaf: false,
			mute: false,
			flags: 0,
			pending: false,
		},
		content: 'hello everyone, this is a message of fairly normal length <@1000000000000000001>',
		timestamp: now,
		edited_timestamp: null,
		tts: false,
		mention_everyone: false,
		mentions: [{ ...user(SELF_ID), member: { roles: [], joined_at: now, deaf: false, mute: false, flags: 0 } }],
		mention_roles: [],
		attachments: [],
		embeds: [{ type: 'rich', title: 'An embed', description: 'With a description', color: 5793266 }],
		pinned: false,
		flags: 0,
		components: [],
		nonce: id(),
	};
};

export const ready = () => ({
	v: 10,
	user: { ...user(SELF_ID), bot: true, verified: true, mfa_enabled: true },
	guilds: [],
	session_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
	resume_gateway_url: 'wss://127.0.0.1',
	shard: [0, 1],
	application: { id: SELF_ID, flags: 0 },
	private_channels: [],
	relationships: [],
	presences: [],
	guild_join_requests: [],
	geo_ordered_rtc_regions: ['us-east'],
	user_settings: {},
	auth: {},
	_trace: ['mock'],
});
