import { channelHandlers } from './channels.ts';
import { expressionHandlers } from './expressions.ts';
import { guildHandlers } from './guilds.ts';
import { memberHandlers } from './members.ts';
import { messageHandlers } from './messages.ts';
import { roleHandlers } from './roles.ts';
import type { Handlers } from './types.ts';
import { userHandlers } from './users.ts';
import { voiceHandlers } from './voice.ts';

export * from './helpers.ts';
export type * from './types.ts';

/**
 * Default dispatch handlers. Each returns the previous value where there is one.
 */
export const handlers: Handlers = {
	...userHandlers,
	...guildHandlers,
	...roleHandlers,
	...channelHandlers,
	...memberHandlers,
	...expressionHandlers,
	...voiceHandlers,
	...messageHandlers,
};
