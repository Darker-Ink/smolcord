import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

// Runs every library against the mock gateway, three times per configuration, and prints the median.
// Usage: bun run.ts [guilds|messages] [lib,lib,...]

interface Library {
	name: string;
	file: string;
	runtime: 'node' | 'bun';
	env?: Record<string, string>;
	args?: string[];
}

const LIBRARIES: Library[] = [
	{ name: 'discord.js', file: 'discordjs', runtime: 'node' },
	{ name: 'eris', file: 'eris', runtime: 'node' },
	{ name: 'detritus', file: 'detritus', runtime: 'node' },
	{ name: 'tiny-discord', file: 'tiny-discord', runtime: 'node' },
	{ name: 'smolcord (node)', file: 'smolcord-client', runtime: 'node' },
	{ name: 'smolcord emit-first (node)', file: 'smolcord-client', runtime: 'node', env: { ORDER: 'emit-first' } },
	{ name: 'smolcord shard (node)', file: 'smolcord-shard', runtime: 'node' },
	{ name: 'smolcord ignoring messages (node)', file: 'smolcord-skip', runtime: 'node' },
	{ name: 'smolcord full cache (node)', file: 'smolcord-client', runtime: 'node', env: { CACHE: 'full' } },
	{ name: 'smolcord minimal (node)', file: 'smolcord-client', runtime: 'node', env: { CACHE: 'minimal' } },
	{
		name: 'smolcord no cache (node)',
		file: 'smolcord-client',
		runtime: 'node',
		env: { ORDER: 'emit-first', CACHE: 'false' },
	},
	{ name: 'smolcord (bun)', file: 'smolcord-client', runtime: 'bun' },
	{
		name: 'smolcord no cache (bun)',
		file: 'smolcord-client',
		runtime: 'bun',
		env: { ORDER: 'emit-first', CACHE: 'false' },
	},
	{ name: 'smolcord ignoring messages (bun)', file: 'smolcord-skip', runtime: 'bun' },
	{ name: 'smolcord emit-first (bun)', file: 'smolcord-client', runtime: 'bun', env: { ORDER: 'emit-first' } },
	{ name: 'smolcord shard (bun)', file: 'smolcord-shard', runtime: 'bun' },
];

const CONFIGS = [
	{ label: 'json', encoding: 'json', compress: 'none' },
	{ label: 'json+zlib', encoding: 'json', compress: 'zlib-stream' },
	{ label: 'json+zstd', encoding: 'json', compress: 'zstd-stream' },
	{ label: 'etf', encoding: 'etf', compress: 'none' },
	{ label: 'etf+zlib', encoding: 'etf', compress: 'zlib-stream' },
	{ label: 'etf+zstd', encoding: 'etf', compress: 'zstd-stream' },
];

const COUNTS = { guilds: 3_000, messages: 50_000 };
const RUNS = Number(process.env.RUNS ?? 3);
const NODE = process.env.NODE_BINARY ?? 'node';

const scenarios = (process.argv[2]?.split(',') ?? ['guilds', 'messages']) as (keyof typeof COUNTS)[];
const only = process.argv[3]?.split(',');
const libraries = only ? LIBRARIES.filter((lib) => only.includes(lib.file)) : LIBRARIES;
const output = process.env.OUTPUT ?? 'results.md';
const measure = (process.env.MEASURE ?? 'rate') as 'rate' | 'heap';
const configs = process.env.CONFIGS
	? CONFIGS.filter((config) => process.env.CONFIGS!.split(',').includes(config.label))
	: CONFIGS;

const env: Record<string, string | undefined> = {
	...process.env,
	NODE_TLS_REJECT_UNAUTHORIZED: '0',
	NODE_NO_WARNINGS: '1',
};
for (const key of ['HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy']) delete env[key];

const exec = (command: string, args: string[], extra: Record<string, string>, timeout: number) =>
	new Promise<string>((resolve) => {
		const child = spawn(command, args, { env: { ...env, ...extra }, cwd: import.meta.dirname });
		let output = '';
		child.stdout.on('data', (chunk: Buffer) => (output += chunk.toString()));
		const timer = setTimeout(() => child.kill('SIGKILL'), timeout);
		child.on('exit', () => {
			clearTimeout(timer);
			resolve(output);
		});
	});

const startServer = (scenario: string, count: number) =>
	new Promise<() => void>((resolve) => {
		const child = spawn('bun', ['mock/server.ts'], {
			env: {
				...env,
				SCENARIO: scenario,
				COUNT: String(count),
				ENCODINGS: 'json,etf',
				COMPRESSIONS: 'none,zlib-stream,zstd-stream',
			},
			cwd: import.meta.dirname,
		});
		child.stdout.on('data', (chunk: Buffer) => {
			if (chunk.toString().includes('ready')) resolve(() => child.kill('SIGKILL'));
		});
	});

const median = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]!;

const results: Record<string, Record<string, Record<string, string>>> = {};

for (const scenario of scenarios) {
	const count = COUNTS[scenario];
	const stop = await startServer(scenario, count);
	results[scenario] = {};
	for (const config of configs)
		for (const lib of libraries) {
			const rates: number[] = [];
			let note = '';
			for (let run = 0; run < RUNS; run++) {
				const [command, args] =
					lib.runtime === 'bun'
						? ['bun', [`libs/${lib.file}.ts`]]
						: [
								NODE,
								[
									...(measure === 'heap' ? ['--expose-gc'] : []),
									...(lib.args ?? []),
									`libs/${lib.file}.ts`,
								],
							];
				const output = await exec(
					command,
					args as string[],
					{
						...lib.env,
						SCENARIO: scenario,
						COUNT: String(count),
						ENCODING: config.encoding,
						COMPRESS: config.compress,
						TIMEOUT: '60000',
					},
					70_000,
				);
				const line = output.trim().split('\n').at(-1) ?? '';
				let result: { rate?: number; heap?: number; error?: string } = {};
				try {
					result = JSON.parse(line) as typeof result;
				} catch {
					result = { error: 'crashed' };
				}
				if (result.rate) rates.push(result[measure] ?? 0);
				else {
					note = result.error === 'unsupported' ? 'n/a' : (result.error ?? 'failed');
					break;
				}
			}
			const cell =
				rates.length === RUNS ? String(median(rates)) : note.startsWith('timed out') ? 'timeout' : note;
			((results[scenario] ??= {})[config.label] ??= {})[lib.name] = cell;
			console.log(`${scenario} ${config.label.padEnd(9)} ${lib.name.padEnd(22)} ${cell}`);
		}
	stop();
}

const table = (scenario: string) => {
	const header = `| ${scenario} | ${libraries.map((lib) => lib.name).join(' | ')} |`;
	const divider = `|${'---|'.repeat(libraries.length + 1)}`;
	const rows = configs.map(
		(config) =>
			`| ${config.label} | ${libraries.map((lib) => results[scenario]?.[config.label]?.[lib.name] ?? '').join(' | ')} |`,
	);
	return [header, divider, ...rows].join('\n');
};

const markdown = scenarios.map(table).join('\n\n');
console.log(`\n${markdown}`);
writeFileSync(new URL(output, import.meta.url), `${markdown}\n`);
