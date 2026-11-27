import { execSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

// How big smolcord is next to the other libraries: source, published package, bundle and install size.

const root = new URL('..', import.meta.url).pathname;
const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;
const run = (command: string, cwd: string) =>
	execSync(command, { cwd, stdio: ['ignore', 'pipe', 'ignore'] }).toString();

const walk = (dir: string, filter: (file: string) => boolean): string[] =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return entry.name === 'node_modules' ? [] : walk(path, filter);
		return filter(path) ? [path] : [];
	});

const lines: string[] = ['| package | source lines | dist js | packed |', '|---|---|---|---|'];
let totals = { lines: 0, dist: 0, packed: 0 };
for (const dir of readdirSync(join(root, 'packages')).sort()) {
	const base = join(root, 'packages', dir);
	const name = (JSON.parse(readFileSync(join(base, 'package.json'), 'utf8')) as { name: string }).name;
	const source = walk(join(base, 'src'), (file) => file.endsWith('.ts'))
		.map(
			(file) =>
				readFileSync(file, 'utf8')
					.split('\n')
					.filter((line) => line.trim() !== '').length,
		)
		.reduce((a, b) => a + b, 0);
	const dist = walk(join(base, 'dist'), (file) => file.endsWith('.js'))
		.map((file) => statSync(file).size)
		.reduce((a, b) => a + b, 0);
	const [pack] = JSON.parse(run('npm pack --dry-run --json', base)) as { size: number }[];
	totals = { lines: totals.lines + source, dist: totals.dist + dist, packed: totals.packed + pack!.size };
	lines.push(`| ${name} | ${source} | ${kb(dist)} | ${kb(pack!.size)} |`);
}
lines.push(`| **total** | **${totals.lines}** | **${kb(totals.dist)}** | **${kb(totals.packed)}** |`);

const bundle = (entry: string, cwd: string) => {
	const out = join(mkdtempSync(join(tmpdir(), 'smol-')), 'bundle.js');
	run(
		`bun build ${entry} --minify --target=node --outfile ${out} --external zlib-sync --external erlpack --external bufferutil --external utf-8-validate`,
		cwd,
	);
	const code = readFileSync(out);
	return { min: code.length, gzip: gzipSync(code).length };
};

const install = (spec: string) => {
	const dir = mkdtempSync(join(tmpdir(), 'install-'));
	writeFileSync(join(dir, 'package.json'), '{"private":true}');
	run(`npm install --no-audit --no-fund --ignore-scripts --omit=optional ${spec}`, dir);
	const modules = join(dir, 'node_modules');
	const size = walk(modules, () => true)
		.map((file) => statSync(file).size)
		.reduce((a, b) => a + b, 0);
	const count = run('npm ls --all --parseable', dir).trim().split('\n').length - 1;
	rmSync(dir, { recursive: true, force: true });
	return { size, count };
};

// smolcord isn't on npm yet, so install the packed tarballs of every package together.
// Release versions are set on a copy so the working tree is never touched.
const packed = mkdtempSync(join(tmpdir(), 'packed-'));
const copy = mkdtempSync(join(tmpdir(), 'copy-'));
cpSync(join(root, 'packages'), join(copy, 'packages'), {
	recursive: true,
	filter: (path) => !path.includes('node_modules'),
});
cpSync(join(root, 'LICENSE'), join(copy, 'LICENSE'));
const order = run(`bun ${join(root, '.github/prepare-release.ts')} v0.1.0`, copy)
	.trim()
	.split('\n');
for (const dir of order) run(`npm pack --pack-destination ${packed}`, join(copy, dir));
rmSync(copy, { recursive: true, force: true });
const tarballs = readdirSync(packed)
	.map((file) => join(packed, file))
	.join(' ');

const comparisons: [string, string, string][] = [
	['smolcord', tarballs, join(root, 'packages/smolcord/dist/index.js')],
	['discord.js', 'discord.js@14.28.1', 'discord.js'],
	['eris', 'eris@0.18.0', 'eris'],
	['detritus-client', 'detritus-client@0.16.3', 'detritus-client'],
	['tiny-discord', 'github:timotejroiko/tiny-discord', 'tiny-discord'],
];

const compare = ['| library | min | min+gzip | install size | packages |', '|---|---|---|---|---|'];
for (const [name, spec, entry] of comparisons) {
	const sizes = bundle(
		entry.startsWith('/') ? entry : `node_modules/${entry}`,
		new URL('.', import.meta.url).pathname,
	);
	const installed = install(spec);
	compare.push(`| ${name} | ${kb(sizes.min)} | ${kb(sizes.gzip)} | ${kb(installed.size)} | ${installed.count} |`);
}

const markdown = `${lines.join('\n')}\n\n${compare.join('\n')}\n`;
console.log(markdown);
writeFileSync(new URL('size.md', import.meta.url), markdown);
