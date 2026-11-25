import type {
	RESTDeleteAPIAutoModerationRuleResult,
	RESTGetAPIAutoModerationRuleResult,
	RESTGetAPIAutoModerationRulesResult,
	RESTPatchAPIAutoModerationRuleJSONBody,
	RESTPatchAPIAutoModerationRuleResult,
	RESTPostAPIAutoModerationRuleJSONBody,
	RESTPostAPIAutoModerationRuleResult,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/auto-moderation
 */
export class AutoModerationAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/auto-moderation#list-auto-moderation-rules-for-guild */
	listRules(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIAutoModerationRulesResult>> {
		return this.rest.get(`/guilds/${guildId}/auto-moderation/rules`, options);
	}

	/** @see https://discord.com/developers/docs/resources/auto-moderation#get-auto-moderation-rule */
	getRule(
		guildId: string,
		ruleId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIAutoModerationRuleResult>> {
		return this.rest.get(`/guilds/${guildId}/auto-moderation/rules/${ruleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/auto-moderation#create-auto-moderation-rule */
	createRule(
		guildId: string,
		body: Loose<RESTPostAPIAutoModerationRuleJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIAutoModerationRuleResult>> {
		return this.rest.post(`/guilds/${guildId}/auto-moderation/rules`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/auto-moderation#modify-auto-moderation-rule */
	editRule(
		guildId: string,
		ruleId: string,
		body: Loose<RESTPatchAPIAutoModerationRuleJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIAutoModerationRuleResult>> {
		return this.rest.patch(`/guilds/${guildId}/auto-moderation/rules/${ruleId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/auto-moderation#delete-auto-moderation-rule */
	deleteRule(
		guildId: string,
		ruleId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIAutoModerationRuleResult>> {
		return this.rest.delete(`/guilds/${guildId}/auto-moderation/rules/${ruleId}`, options);
	}
}
