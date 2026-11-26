import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

interface Manifest {
	name: string;
	version: string;
	private?: boolean;
	dependencies?: Record<string, string>;
}

const version = process.argv[2]?.replace(/^v/, '');
if (!version || !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version))
	throw new Error(`Invalid release version "${process.argv[2]}"`);

const packages = readdirSync('packages').map((dir) => {
	const path = join('packages', dir, 'package.json');
	return { dir: join('packages', dir), path, manifest: JSON.parse(readFileSync(path, 'utf8')) as Manifest };
});

for (const { dir, path, manifest } of packages) {
	if (manifest.private) continue;
	copyFileSync('LICENSE', join(dir, 'LICENSE'));
	manifest.version = version;
	for (const [name, range] of Object.entries(manifest.dependencies ?? {}))
		if (range.startsWith('workspace:')) manifest.dependencies![name] = version;
	writeFileSync(path, `${JSON.stringify(manifest, null, '\t')}\n`);
}

// Dependencies first so a partially failed release never leaves a package pointing at an unpublished version.
const names = new Set(packages.map((pkg) => pkg.manifest.name));
const done = new Set<string>();
const order: string[] = [];
while (order.length < packages.length) {
	const ready = packages.filter(
		(pkg) =>
			!done.has(pkg.manifest.name) &&
			Object.keys(pkg.manifest.dependencies ?? {}).every((dep) => !names.has(dep) || done.has(dep)),
	);
	if (ready.length === 0) throw new Error('Workspace dependencies are circular');
	for (const pkg of ready) {
		done.add(pkg.manifest.name);
		if (!pkg.manifest.private) order.push(pkg.dir);
	}
}

console.log(order.join('\n'));
