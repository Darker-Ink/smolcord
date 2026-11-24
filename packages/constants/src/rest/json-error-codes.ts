/**
 * @see https://discord.com/developers/docs/topics/opcodes-and-status-codes#json-json-error-codes
 */
export const JSONErrorCodes = {
	/** General error (such as a malformed request body, amongst other things). */
	GENERAL_ERROR: 0,
	UNKNOWN_ACCOUNT: 10001,
	UNKNOWN_APPLICATION: 10002,
	UNKNOWN_CHANNEL: 10003,
	UNKNOWN_GUILD: 10004,
	UNKNOWN_INTEGRATION: 10005,
	UNKNOWN_INVITE: 10006,
	UNKNOWN_MEMBER: 10007,
	UNKNOWN_MESSAGE: 10008,
	UNKNOWN_PERMISSION_OVERWRITE: 10009,
	UNKNOWN_PROVIDER: 10010,
	UNKNOWN_ROLE: 10011,
	UNKNOWN_TOKEN: 10012,
	UNKNOWN_USER: 10013,
	UNKNOWN_EMOJI: 10014,
	UNKNOWN_WEBHOOK: 10015,
	UNKNOWN_WEBHOOK_SERVICE: 10016,
	UNKNOWN_SESSION: 10020,
	UNKNOWN_ASSET: 10021,
	UNKNOWN_BAN: 10026,
	UNKNOWN_SKU: 10027,
	UNKNOWN_STORE_LISTING: 10028,
	UNKNOWN_ENTITLEMENT: 10029,
	UNKNOWN_BUILD: 10030,
	UNKNOWN_LOBBY: 10031,
	UNKNOWN_BRANCH: 10032,
	UNKNOWN_STORE_DIRECTORY_LAYOUT: 10033,
	UNKNOWN_REDISTRIBUTABLE: 10036,
	UNKNOWN_GIFT_CODE: 10038,
	UNKNOWN_STREAM: 10049,
	UNKNOWN_PREMIUM_SERVER_SUBSCRIBE_COOLDOWN: 10050,
	UNKNOWN_GUILD_TEMPLATE: 10057,
	UNKNOWN_DISCOVERABLE_SERVER_CATEGORY: 10059,
	UNKNOWN_STICKER: 10060,
	UNKNOWN_STICKER_PACK: 10061,
	UNKNOWN_INTERACTION: 10062,
	UNKNOWN_APPLICATION_COMMAND: 10063,
	UNKNOWN_VOICE_STATE: 10065,
	UNKNOWN_APPLICATION_COMMAND_PERMISSIONS: 10066,
	UNKNOWN_STAGE_INSTANCE: 10067,
	UNKNOWN_GUILD_MEMBER_VERIFICATION_FORM: 10068,
	UNKNOWN_GUILD_WELCOME_SCREEN: 10069,
	UNKNOWN_GUILD_SCHEDULED_EVENT: 10070,
	UNKNOWN_GUILD_SCHEDULED_EVENT_USER: 10071,
	UNKNOWN_TAG: 10087,
	UNKNOWN_SOUND: 10097,
	/** Unknown invite target users job (invite exists but has no target users). */
	UNKNOWN_INVITE_TARGET_USERS_JOB: 10124,
	/** Unknown invite target users (invite exists but has no target users). */
	UNKNOWN_INVITE_TARGET_USERS: 10129,
	BOTS_CANNOT_USE_THIS_ENDPOINT: 20001,
	ONLY_BOTS_CAN_USE_THIS_ENDPOINT: 20002,
	EXPLICIT_CONTENT_CANNOT_BE_SENT_TO_THE_DESIRED_RECIPIENTS: 20009,
	/** You are not authorized to perform this action on this application. */
	NOT_AUTHORIZED_TO_PERFORM_THIS_ACTION_ON_THIS_APPLICATION: 20012,
	/** This action requires a premium subscription. */
	PREMIUM_SUBSCRIPTION_REQUIRED: 20015,
	/** This action cannot be performed due to slowmode rate limit. */
	SLOWMODE_RATE_LIMIT: 20016,
	/** Only the owner of this account can perform this action. */
	ONLY_ACCOUNT_OWNER_CAN_PERFORM_THIS_ACTION: 20018,
	/** This message cannot be edited due to announcement rate limits. */
	ANNOUNCEMENT_EDIT_LIMIT_EXCEEDED: 20022,
	UNDER_MINIMUM_AGE: 20024,
	/** The write action you are performing on the channel has hit the write rate limit. */
	CHANNEL_WRITE_RATE_LIMIT: 20028,
	/** The write action you are performing on the server has hit the write rate limit. */
	SERVER_WRITE_RATE_LIMIT: 20029,
	/** Your Stage topic, server name, server description, or channel names contain words that are not allowed. */
	DISALLOWED_WORDS: 20031,
	GUILD_PREMIUM_SUBSCRIPTION_LEVEL_TOO_LOW: 20035,
	/** Maximum number of guilds reached (100). */
	MAXIMUM_GUILDS: 30001,
	/** Maximum number of friends reached (1000). */
	MAXIMUM_FRIENDS: 30002,
	/** Maximum number of pins reached for the channel (250). */
	MAXIMUM_PINS: 30003,
	/** Maximum number of recipients reached (10). */
	MAXIMUM_RECIPIENTS: 30004,
	/** Maximum number of guild roles reached (250). */
	MAXIMUM_GUILD_ROLES: 30005,
	/** Maximum number of webhooks reached (15). */
	MAXIMUM_WEBHOOKS: 30007,
	/** Maximum number of emojis reached. */
	MAXIMUM_EMOJIS: 30008,
	/** Maximum number of reactions reached (20). */
	MAXIMUM_REACTIONS: 30010,
	/** Maximum number of group DMs reached (10). */
	MAXIMUM_GROUP_DMS: 30011,
	/** Maximum number of guild channels reached (500). */
	MAXIMUM_GUILD_CHANNELS: 30013,
	/** Maximum number of attachments in a message reached (10). */
	MAXIMUM_ATTACHMENTS: 30015,
	/** Maximum number of invites reached (1000). */
	MAXIMUM_INVITES: 30016,
	/** Maximum number of animated emojis reached. */
	MAXIMUM_ANIMATED_EMOJIS: 30018,
	/** Maximum number of server members reached. */
	MAXIMUM_SERVER_MEMBERS: 30019,
	/** Maximum number of server categories has been reached (5). */
	MAXIMUM_SERVER_CATEGORIES: 30030,
	/** Guild already has a template. */
	GUILD_ALREADY_HAS_TEMPLATE: 30031,
	/** Maximum number of application commands reached. */
	MAXIMUM_APPLICATION_COMMANDS: 30032,
	/** Maximum number of thread participants has been reached (1000). */
	MAXIMUM_THREAD_PARTICIPANTS: 30033,
	/** Maximum number of daily application command creates has been reached (200). */
	MAXIMUM_DAILY_APPLICATION_COMMAND_CREATES: 30034,
	/** Maximum number of bans for non-guild members have been exceeded. */
	MAXIMUM_BANS_FOR_NON_GUILD_MEMBERS: 30035,
	/** Maximum number of bans fetches has been reached. */
	MAXIMUM_BAN_FETCHES: 30037,
	/** Maximum number of uncompleted guild scheduled events reached (100). */
	MAXIMUM_UNCOMPLETED_GUILD_SCHEDULED_EVENTS: 30038,
	/** Maximum number of stickers reached. */
	MAXIMUM_STICKERS: 30039,
	/** Maximum number of prune requests has been reached. Try again later. */
	MAXIMUM_PRUNE_REQUESTS: 30040,
	/** Maximum number of guild widget settings updates has been reached. Try again later. */
	MAXIMUM_GUILD_WIDGET_SETTINGS_UPDATES: 30042,
	/** Maximum number of soundboard sounds reached. */
	MAXIMUM_SOUNDBOARD_SOUNDS: 30045,
	/** Maximum number of edits to messages older than 1 hour reached. Try again later. */
	MAXIMUM_EDITS_TO_MESSAGES_OLDER_THAN_ONE_HOUR: 30046,
	/** Maximum number of pinned threads in a forum channel has been reached. */
	MAXIMUM_PINNED_THREADS_IN_FORUM: 30047,
	/** Maximum number of tags in a forum channel has been reached. */
	MAXIMUM_TAGS_IN_FORUM: 30048,
	/** Bitrate is too high for channel of this type. */
	BITRATE_TOO_HIGH_FOR_CHANNEL_TYPE: 30052,
	/** Maximum number of premium emojis reached (25). */
	MAXIMUM_PREMIUM_EMOJIS: 30056,
	/** Maximum number of webhooks per guild reached (1000). */
	MAXIMUM_WEBHOOKS_PER_GUILD: 30058,
	/** Maximum number of channel permission overwrites reached (1000). */
	MAXIMUM_CHANNEL_PERMISSION_OVERWRITES: 30060,
	/** The channels for this guild are too large. */
	GUILD_CHANNELS_TOO_LARGE: 30061,
	/** Target users limit for this guild reached. */
	TARGET_USERS_LIMIT_REACHED: 30084,
	/** Unauthorized. Provide a valid token and try again. */
	UNAUTHORIZED: 40001,
	/** You need to verify your account in order to perform this action. */
	VERIFY_ACCOUNT: 40002,
	/** You are opening direct messages too fast. */
	OPENING_DIRECT_MESSAGES_TOO_FAST: 40003,
	/** Send messages has been temporarily disabled. */
	SEND_MESSAGES_TEMPORARILY_DISABLED: 40004,
	/** Request entity too large. Try sending something smaller in size. */
	REQUEST_ENTITY_TOO_LARGE: 40005,
	/** This feature has been temporarily disabled server-side. */
	FEATURE_TEMPORARILY_DISABLED: 40006,
	/** The user is banned from this guild. */
	USER_BANNED_FROM_GUILD: 40007,
	/** Only one channel can have a parent_id modified at a time. */
	ONLY_ONE_CHANNEL_PARENT_ID_CAN_BE_MODIFIED: 40009,
	/** Connection has been revoked. */
	CONNECTION_REVOKED: 40012,
	ONLY_CONSUMABLE_SKUS_CAN_BE_CONSUMED: 40018,
	/** You can only delete sandbox entitlements. */
	ONLY_SANDBOX_ENTITLEMENTS_CAN_BE_DELETED: 40019,
	/** Target user is not connected to voice. */
	TARGET_USER_NOT_CONNECTED_TO_VOICE: 40032,
	/** This message has already been crossposted. */
	MESSAGE_ALREADY_CROSSPOSTED: 40033,
	/** An application command with that name already exists. */
	APPLICATION_COMMAND_WITH_THAT_NAME_ALREADY_EXISTS: 40041,
	APPLICATION_INTERACTION_FAILED_TO_SEND: 40043,
	/** Cannot send a message in a forum channel. */
	CANNOT_SEND_MESSAGE_IN_FORUM_CHANNEL: 40058,
	/** Interaction has already been acknowledged. */
	INTERACTION_ALREADY_ACKNOWLEDGED: 40060,
	TAG_NAMES_MUST_BE_UNIQUE: 40061,
	/** Service resource is being rate limited. */
	SERVICE_RESOURCE_RATE_LIMITED: 40062,
	/** There are no tags available that can be set by non-moderators. */
	NO_TAGS_AVAILABLE_FOR_NON_MODERATORS: 40066,
	/** A tag is required to create a forum post in this channel. */
	TAG_REQUIRED_TO_CREATE_FORUM_POST: 40067,
	/** An entitlement has already been granted for this resource. */
	ENTITLEMENT_ALREADY_GRANTED: 40074,
	/** This interaction has hit the maximum number of follow up messages. */
	MAXIMUM_FOLLOW_UP_MESSAGES: 40094,
	/** Target users are already being processed for this invite. */
	TARGET_USERS_ALREADY_PROCESSING: 40114,
	/** Target users file has not been processed. */
	TARGET_USERS_FILE_NOT_PROCESSED: 40115,
	/** Cloudflare is blocking your request. This can often be resolved by setting a proper User Agent. */
	CLOUDFLARE_BLOCKED: 40333,
	MISSING_ACCESS: 50001,
	INVALID_ACCOUNT_TYPE: 50002,
	/** Cannot execute action on a DM channel. */
	CANNOT_EXECUTE_ACTION_ON_DM_CHANNEL: 50003,
	GUILD_WIDGET_DISABLED: 50004,
	/** Cannot edit a message authored by another user. */
	CANNOT_EDIT_MESSAGE_AUTHORED_BY_ANOTHER_USER: 50005,
	/** Cannot send an empty message. */
	CANNOT_SEND_EMPTY_MESSAGE: 50006,
	CANNOT_SEND_MESSAGES_TO_THIS_USER: 50007,
	/** Cannot send messages in a non-text channel. */
	CANNOT_SEND_MESSAGES_IN_NON_TEXT_CHANNEL: 50008,
	/** Channel verification level is too high for you to gain access. */
	CHANNEL_VERIFICATION_LEVEL_TOO_HIGH: 50009,
	/** OAuth2 application does not have a bot. */
	OAUTH2_APPLICATION_DOES_NOT_HAVE_BOT: 50010,
	OAUTH2_APPLICATION_LIMIT_REACHED: 50011,
	INVALID_OAUTH2_STATE: 50012,
	/** You lack permissions to perform that action. */
	MISSING_PERMISSIONS: 50013,
	/** Invalid authentication token provided. */
	INVALID_AUTHENTICATION_TOKEN: 50014,
	/** Note was too long. */
	NOTE_TOO_LONG: 50015,
	/** Provided too few or too many messages to delete. Must provide at least 2 and fewer than 100 messages to delete. */
	INVALID_BULK_DELETE_QUANTITY: 50016,
	INVALID_MFA_LEVEL: 50017,
	/** A message can only be pinned to the channel it was sent in. */
	CANNOT_PIN_MESSAGE_IN_DIFFERENT_CHANNEL: 50019,
	/** Invite code was either invalid or taken. */
	INVALID_OR_TAKEN_INVITE_CODE: 50020,
	/** Cannot execute action on a system message. */
	CANNOT_EXECUTE_ACTION_ON_SYSTEM_MESSAGE: 50021,
	CANNOT_EXECUTE_ACTION_ON_THIS_CHANNEL_TYPE: 50024,
	/** Invalid OAuth2 access token provided. */
	INVALID_OAUTH2_ACCESS_TOKEN: 50025,
	MISSING_REQUIRED_OAUTH2_SCOPE: 50026,
	/** Invalid webhook token provided. */
	INVALID_WEBHOOK_TOKEN: 50027,
	INVALID_ROLE: 50028,
	INVALID_RECIPIENTS: 50033,
	/** A message provided was too old to bulk delete. */
	BULK_DELETE_MESSAGE_TOO_OLD: 50034,
	/** Invalid form body (returned for both `application/json` and `multipart/form-data` bodies), or invalid `Content-Type`. */
	INVALID_FORM_BODY: 50035,
	/** An invite was accepted to a guild the application's bot is not in. */
	INVITE_ACCEPTED_TO_GUILD_NOT_CONTAINING_BOT: 50036,
	INVALID_ACTIVITY_ACTION: 50039,
	/** Invalid API version provided. */
	INVALID_API_VERSION: 50041,
	/** File uploaded exceeds the maximum size. */
	FILE_UPLOADED_EXCEEDS_MAXIMUM_SIZE: 50045,
	INVALID_FILE_UPLOADED: 50046,
	/** Cannot self-redeem this gift. */
	CANNOT_SELF_REDEEM_GIFT: 50054,
	INVALID_GUILD: 50055,
	INVALID_SKU: 50057,
	INVALID_REQUEST_ORIGIN: 50067,
	INVALID_MESSAGE_TYPE: 50068,
	PAYMENT_SOURCE_REQUIRED_TO_REDEEM_GIFT: 50070,
	/** Cannot modify a system webhook. */
	CANNOT_MODIFY_SYSTEM_WEBHOOK: 50073,
	/** Cannot delete a channel required for Community guilds. */
	CANNOT_DELETE_CHANNEL_REQUIRED_FOR_COMMUNITY_GUILDS: 50074,
	/** Cannot edit stickers within a message. */
	CANNOT_EDIT_STICKERS_WITHIN_MESSAGE: 50080,
	INVALID_STICKER_SENT: 50081,
	/** Tried to perform an operation on an archived thread, such as editing a message or adding a user to the thread. */
	INVALID_ACTION_ON_ARCHIVED_THREAD: 50083,
	INVALID_THREAD_NOTIFICATION_SETTINGS: 50084,
	/** `before` value is earlier than the thread creation date. */
	BEFORE_VALUE_EARLIER_THAN_THREAD_CREATION_DATE: 50085,
	COMMUNITY_SERVER_CHANNELS_MUST_BE_TEXT_CHANNELS: 50086,
	/** The entity type of the event is different from the entity you are trying to start the event for. */
	EVENT_ENTITY_TYPE_DIFFERENT_FROM_ENTITY: 50091,
	/** This server is not available in your location. */
	SERVER_NOT_AVAILABLE_IN_YOUR_LOCATION: 50095,
	/** This server needs monetization enabled in order to perform this action. */
	SERVER_NEEDS_MONETIZATION_ENABLED: 50097,
	/** This server needs more boosts to perform this action. */
	SERVER_NEEDS_MORE_BOOSTS: 50101,
	/** The request body contains invalid JSON. */
	INVALID_JSON_IN_REQUEST_BODY: 50109,
	/** The provided file is invalid. */
	INVALID_PROVIDED_FILE: 50110,
	/** The provided file type is invalid. */
	INVALID_PROVIDED_FILE_TYPE: 50123,
	/** The provided file duration exceeds maximum of 5.2 seconds. */
	PROVIDED_FILE_DURATION_EXCEEDS_MAXIMUM: 50124,
	OWNER_CANNOT_BE_PENDING_MEMBER: 50131,
	/** Ownership cannot be transferred to a bot user. */
	OWNERSHIP_CANNOT_BE_TRANSFERRED_TO_BOT: 50132,
	/** Failed to resize asset below the maximum size: 262144. */
	FAILED_TO_RESIZE_ASSET_BELOW_MAXIMUM_SIZE: 50138,
	/** Cannot mix subscription and non subscription roles for an emoji. */
	CANNOT_MIX_SUBSCRIPTION_AND_NON_SUBSCRIPTION_ROLES_FOR_EMOJI: 50144,
	CANNOT_CONVERT_BETWEEN_PREMIUM_EMOJI_AND_NORMAL_EMOJI: 50145,
	UPLOADED_FILE_NOT_FOUND: 50146,
	/** The specified emoji is invalid. */
	INVALID_EMOJI: 50151,
	VOICE_MESSAGES_DO_NOT_SUPPORT_ADDITIONAL_CONTENT: 50159,
	/** Voice messages must have a single audio attachment. */
	VOICE_MESSAGES_MUST_HAVE_SINGLE_AUDIO_ATTACHMENT: 50160,
	VOICE_MESSAGES_MUST_HAVE_SUPPORTING_METADATA: 50161,
	VOICE_MESSAGES_CANNOT_BE_EDITED: 50162,
	CANNOT_DELETE_GUILD_SUBSCRIPTION_INTEGRATION: 50163,
	/** Cannot send voice effect when user is server muted, deafened, or suppressed. */
	CANNOT_SEND_VOICE_EFFECT: 50167,
	/** You cannot send voice messages in this channel. */
	CANNOT_SEND_VOICE_MESSAGES_IN_THIS_CHANNEL: 50173,
	/** The user account must first be verified. */
	USER_ACCOUNT_MUST_BE_VERIFIED: 50178,
	/** The provided file does not have a valid duration. */
	PROVIDED_FILE_DOES_NOT_HAVE_VALID_DURATION: 50192,
	/** Invite is expired. */
	INVITE_EXPIRED: 50270,
	/** Cannot send messages to this user due to having no mutual guilds. */
	CANNOT_SEND_MESSAGES_TO_USER_WITH_NO_MUTUAL_GUILDS: 50278,
	/** You do not have permission to send this sticker. */
	MISSING_PERMISSION_TO_SEND_STICKER: 50600,
	/** Two factor is required for this operation. */
	TWO_FACTOR_REQUIRED: 60003,
	NO_USERS_WITH_DISCORD_TAG_EXIST: 80004,
	/** Reaction was blocked. */
	REACTION_BLOCKED: 90001,
	/** User cannot use burst reactions. */
	CANNOT_USE_BURST_REACTIONS: 90002,
	/** Index not yet available. Try again later. */
	INDEX_NOT_YET_AVAILABLE: 110000,
	/** Application not yet available. Try again later. */
	APPLICATION_NOT_YET_AVAILABLE: 110001,
	/** API resource is currently overloaded. Try again a little later. */
	API_RESOURCE_OVERLOADED: 130000,
	/** The Stage is already open. */
	STAGE_ALREADY_OPEN: 150006,
	/** Cannot reply without permission to read message history. */
	CANNOT_REPLY_WITHOUT_READ_MESSAGE_HISTORY_PERMISSION: 160002,
	/** A thread has already been created for this message. */
	THREAD_ALREADY_CREATED_FOR_MESSAGE: 160004,
	/** Thread is locked. */
	THREAD_LOCKED: 160005,
	/** Maximum number of active threads reached. */
	MAXIMUM_ACTIVE_THREADS: 160006,
	/** Maximum number of active announcement threads reached. */
	MAXIMUM_ACTIVE_ANNOUNCEMENT_THREADS: 160007,
	/** Cannot reference a message without permission to read message history. */
	CANNOT_REFERENCE_WITHOUT_READ_MESSAGE_HISTORY_PERMISSION: 160009,
	NSFW_CHANNEL_MESSAGE_REFERENCE_NOT_ALLOWED: 160010,
	/** You cannot forward a message whose content you cannot read. */
	CANNOT_FORWARD_UNREADABLE_MESSAGE: 160014,
	INVALID_JSON_FOR_UPLOADED_LOTTIE_FILE: 170001,
	/** Uploaded Lotties cannot contain rasterized images such as PNG or JPEG. */
	UPLOADED_LOTTIES_CANNOT_CONTAIN_RASTERIZED_IMAGES: 170002,
	STICKER_MAXIMUM_FRAMERATE_EXCEEDED: 170003,
	/** Sticker frame count exceeds maximum of 1000 frames. */
	STICKER_FRAME_COUNT_EXCEEDS_MAXIMUM: 170004,
	LOTTIE_ANIMATION_MAXIMUM_DIMENSIONS_EXCEEDED: 170005,
	/** Sticker frame rate is either too small or too large. */
	STICKER_FRAME_RATE_TOO_SMALL_OR_TOO_LARGE: 170006,
	/** Sticker animation duration exceeds maximum of 5 seconds. */
	STICKER_ANIMATION_DURATION_EXCEEDS_MAXIMUM: 170007,
	/** Cannot update a finished event. */
	CANNOT_UPDATE_FINISHED_EVENT: 180000,
	/** Failed to create stage needed for stage event. */
	FAILED_TO_CREATE_STAGE_FOR_STAGE_EVENT: 180002,
	/** Message was blocked by automatic moderation. */
	MESSAGE_BLOCKED_BY_AUTOMATIC_MODERATION: 200000,
	/** Title was blocked by automatic moderation. */
	TITLE_BLOCKED_BY_AUTOMATIC_MODERATION: 200001,
	/** Webhooks posted to forum channels must have a thread_name or thread_id. */
	WEBHOOKS_POSTED_TO_FORUM_CHANNELS_MUST_HAVE_THREAD_NAME_OR_THREAD_ID: 220001,
	/** Webhooks posted to forum channels cannot have both a thread_name and thread_id. */
	WEBHOOKS_POSTED_TO_FORUM_CHANNELS_CANNOT_HAVE_BOTH_THREAD_NAME_AND_THREAD_ID: 220002,
	WEBHOOKS_CAN_ONLY_CREATE_THREADS_IN_FORUM_CHANNELS: 220003,
	WEBHOOK_SERVICES_CANNOT_BE_USED_IN_FORUM_CHANNELS: 220004,
	MESSAGE_BLOCKED_BY_HARMFUL_LINKS_FILTER: 240000,
	/** Access to joining new servers has been limited for the user. */
	JOINING_NEW_SERVERS_LIMITED: 340015,
	/** Cannot enable onboarding, requirements are not met. */
	CANNOT_ENABLE_ONBOARDING_REQUIREMENTS_NOT_MET: 350000,
	/** Cannot update onboarding while below requirements. */
	CANNOT_UPDATE_ONBOARDING_BELOW_REQUIREMENTS: 350001,
	/** Access to file uploads has been limited for this guild. */
	FILE_UPLOADS_LIMITED: 400001,
	FAILED_TO_BAN_USERS: 500000,
	POLL_VOTING_BLOCKED: 520000,
	POLL_EXPIRED: 520001,
	INVALID_CHANNEL_TYPE_FOR_POLL_CREATION: 520002,
	/** Cannot edit a poll message. */
	CANNOT_EDIT_POLL_MESSAGE: 520003,
	/** Cannot use an emoji included with the poll. */
	CANNOT_USE_EMOJI_INCLUDED_WITH_POLL: 520004,
	/** Cannot expire a non-poll message. */
	CANNOT_EXPIRE_NON_POLL_MESSAGE: 520006,
	/** Your Discord application has not been granted the permission to use provisional accounts. */
	PROVISIONAL_ACCOUNTS_PERMISSION_NOT_GRANTED: 530000,
	/** The ID token JWT you have provided is expired. */
	ID_TOKEN_EXPIRED: 530001,
	/** The issuer in the ID token JWT you have provided does not match what you have configured. */
	ID_TOKEN_ISSUER_MISMATCH: 530002,
	/** The audience in the ID token JWT you have provided does not match the audience in your OIDC configuration. */
	ID_TOKEN_AUDIENCE_MISMATCH: 530003,
	/** The ID token you provided was issued too long ago. */
	ID_TOKEN_ISSUED_TOO_LONG_AGO: 530004,
	/** Discord failed to generate a unique username within the allotted time. Not a terminal error; retry. */
	FAILED_TO_GENERATE_UNIQUE_USERNAME: 530006,
	/** Your client secret is invalid. */
	INVALID_CLIENT_SECRET: 530007,
} as const;

export type JSONErrorCode = (typeof JSONErrorCodes)[keyof typeof JSONErrorCodes];
