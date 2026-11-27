import { REST } from '../core/rest.ts';
import type { RESTOptions } from '../core/rest.ts';
import { ApplicationsAPI } from './applications.ts';
import { AuditLogsAPI } from './audit-logs.ts';
import { AutoModerationAPI } from './auto-moderation.ts';
import { ChannelsAPI } from './channels.ts';
import { CommandsAPI } from './commands.ts';
import { EmojisAPI } from './emojis.ts';
import { GatewayAPI } from './gateway.ts';
import { GuildsAPI } from './guilds.ts';
import { InteractionsAPI } from './interactions.ts';
import { InvitesAPI } from './invites.ts';
import { LobbiesAPI } from './lobbies.ts';
import { MessagesAPI } from './messages.ts';
import { MonetizationAPI } from './monetization.ts';
import { OAuth2API } from './oauth2.ts';
import { PollsAPI } from './polls.ts';
import { RoleConnectionsAPI } from './role-connections.ts';
import { ScheduledEventsAPI } from './scheduled-events.ts';
import { SoundboardAPI } from './soundboard.ts';
import { StageInstancesAPI } from './stage-instances.ts';
import { StickersAPI } from './stickers.ts';
import { TemplatesAPI } from './templates.ts';
import { UsersAPI } from './users.ts';
import { VoiceAPI } from './voice.ts';
import { WebhooksAPI } from './webhooks.ts';

/**
 * Every route helper, grouped like Discord's docs. Extend this or any resource class to add endpoints.
 */
export class API {
	readonly rest: REST;
	readonly applications: ApplicationsAPI;
	readonly auditLogs: AuditLogsAPI;
	readonly autoModeration: AutoModerationAPI;
	readonly channels: ChannelsAPI;
	readonly commands: CommandsAPI;
	readonly emojis: EmojisAPI;
	readonly gateway: GatewayAPI;
	readonly guilds: GuildsAPI;
	readonly interactions: InteractionsAPI;
	readonly invites: InvitesAPI;
	readonly lobbies: LobbiesAPI;
	readonly messages: MessagesAPI;
	readonly monetization: MonetizationAPI;
	readonly oauth2: OAuth2API;
	readonly polls: PollsAPI;
	readonly roleConnections: RoleConnectionsAPI;
	readonly scheduledEvents: ScheduledEventsAPI;
	readonly soundboard: SoundboardAPI;
	readonly stageInstances: StageInstancesAPI;
	readonly stickers: StickersAPI;
	readonly templates: TemplatesAPI;
	readonly users: UsersAPI;
	readonly voice: VoiceAPI;
	readonly webhooks: WebhooksAPI;

	/** Pass a REST instance to share its rate limits, or options to create one. */
	constructor(rest: REST | RESTOptions) {
		rest = rest instanceof REST ? rest : new REST(rest);
		this.rest = rest;
		this.applications = new ApplicationsAPI(rest);
		this.auditLogs = new AuditLogsAPI(rest);
		this.autoModeration = new AutoModerationAPI(rest);
		this.channels = new ChannelsAPI(rest);
		this.commands = new CommandsAPI(rest);
		this.emojis = new EmojisAPI(rest);
		this.gateway = new GatewayAPI(rest);
		this.guilds = new GuildsAPI(rest);
		this.interactions = new InteractionsAPI(rest);
		this.invites = new InvitesAPI(rest);
		this.lobbies = new LobbiesAPI(rest);
		this.messages = new MessagesAPI(rest);
		this.monetization = new MonetizationAPI(rest);
		this.oauth2 = new OAuth2API(rest);
		this.polls = new PollsAPI(rest);
		this.roleConnections = new RoleConnectionsAPI(rest);
		this.scheduledEvents = new ScheduledEventsAPI(rest);
		this.soundboard = new SoundboardAPI(rest);
		this.stageInstances = new StageInstancesAPI(rest);
		this.stickers = new StickersAPI(rest);
		this.templates = new TemplatesAPI(rest);
		this.users = new UsersAPI(rest);
		this.voice = new VoiceAPI(rest);
		this.webhooks = new WebhooksAPI(rest);
	}
}
