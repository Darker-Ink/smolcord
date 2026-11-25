import type { Loose } from '@smolcord/runtime';
import type { GatewayDispatchPayload, GatewaySendPayload } from 'discord-api-types/v10';

type DiscordDispatchEvents = { [P in GatewayDispatchPayload as `${P['t']}`]: Loose<P['d']> };

/**
 * Dispatch event name to payload data. Augment this to type events Discord adds before the types catch up.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DispatchEvents extends DiscordDispatchEvents {}

export type DispatchPayload = {
	[K in keyof DispatchEvents]: { op: 0; t: K; s: number; d: DispatchEvents[K] };
}[keyof DispatchEvents];

type NumericOpcode<O> = `${O & number}` extends `${infer N extends number}` ? N : never;

/**
 * Payloads that can be sent to the gateway, with plain numeric opcodes.
 */
export type SendPayload = GatewaySendPayload extends infer P
	? P extends { op: infer O; d: infer D }
		? { op: NumericOpcode<O>; d: Loose<D> }
		: never
	: never;
