import type {
	RESTDeleteAPIEntitlementResult,
	RESTGetAPIEntitlementResult,
	RESTGetAPIEntitlementsQuery,
	RESTGetAPIEntitlementsResult,
	RESTGetAPISKUsResult,
	RESTGetAPISKUSubscriptionResult,
	RESTGetAPISKUSubscriptionsQuery,
	RESTGetAPISKUSubscriptionsResult,
	RESTPostAPIEntitlementConsumeResult,
	RESTPostAPIEntitlementJSONBody,
	RESTPostAPIEntitlementResult,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/entitlement
 * @see https://discord.com/developers/docs/resources/sku
 * @see https://discord.com/developers/docs/resources/subscription
 */
export class MonetizationAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/entitlement#list-entitlements */
	listEntitlements(
		applicationId: string,
		query?: Loose<RESTGetAPIEntitlementsQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIEntitlementsResult>> {
		return this.rest.get(`/applications/${applicationId}/entitlements`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/entitlement#get-entitlement */
	getEntitlement(
		applicationId: string,
		entitlementId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIEntitlementResult>> {
		return this.rest.get(`/applications/${applicationId}/entitlements/${entitlementId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/entitlement#consume-an-entitlement */
	consumeEntitlement(
		applicationId: string,
		entitlementId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIEntitlementConsumeResult>> {
		return this.rest.post(`/applications/${applicationId}/entitlements/${entitlementId}/consume`, options);
	}

	/** @see https://discord.com/developers/docs/resources/entitlement#create-test-entitlement */
	createTestEntitlement(
		applicationId: string,
		body: Loose<RESTPostAPIEntitlementJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIEntitlementResult>> {
		return this.rest.post(`/applications/${applicationId}/entitlements`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/entitlement#delete-test-entitlement */
	deleteTestEntitlement(
		applicationId: string,
		entitlementId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIEntitlementResult>> {
		return this.rest.delete(`/applications/${applicationId}/entitlements/${entitlementId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/sku#list-skus */
	listSKUs(applicationId: string, options?: RouteOptions): Promise<Loose<RESTGetAPISKUsResult>> {
		return this.rest.get(`/applications/${applicationId}/skus`, options);
	}

	/** @see https://discord.com/developers/docs/resources/subscription#list-sku-subscriptions */
	listSKUSubscriptions(
		skuId: string,
		query?: Loose<RESTGetAPISKUSubscriptionsQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPISKUSubscriptionsResult>> {
		return this.rest.get(`/skus/${skuId}/subscriptions`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/subscription#get-sku-subscription */
	getSKUSubscription(
		skuId: string,
		subscriptionId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPISKUSubscriptionResult>> {
		return this.rest.get(`/skus/${skuId}/subscriptions/${subscriptionId}`, options);
	}
}
