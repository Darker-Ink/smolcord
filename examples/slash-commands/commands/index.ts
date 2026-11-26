import { avatar } from './avatar.ts';
import type { Command } from './command.ts';
import { ping } from './ping.ts';
import { purge } from './purge.ts';

export const commands = new Map<string, Command>([ping, avatar, purge].map((command) => [command.data.name, command]));
