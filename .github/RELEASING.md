# Releasing

Every package is released together with the same version, taken from the GitHub release tag. Package versions in the repo stay at `0.0.0`.

## Releasing a version

1. Create a GitHub release with a `vX.Y.Z` tag. Mark it as a pre-release to publish under the `next` dist-tag.
2. The release workflow runs the checks, sets the versions and stage-publishes every package through trusted publishing, with provenance.
3. Approve the staged versions with 2FA, on npmjs.com under Staged Packages or with:

```bash
npm stage list
```

```bash
npm stage approve <stage-id>
```

Set the `NPM_PUBLISH_MODE` repository variable to `publish` to skip the approval step.

## First release

Trusted publishing can only be set up for packages that already exist, so the first version is published by hand.

```bash
npm login
```

```bash
bun .github/prepare-release.ts v0.1.0 > /tmp/publish-order && bun run build
```

```bash
while read -r dir; do (cd "$dir" && npm publish); done < /tmp/publish-order
```

```bash
git checkout -- packages && rm -f packages/*/LICENSE
```

Then link every package to the release workflow. A link expires if no release uses it within 2 days, so do this right before the next release.

```bash
for name in smolcord @smolcord/{types,constants,etf,runtime,util,builders,rest,gateway,cache}; do npm trust github "$name" --file release.yml --repo Darker-Ink/smolcord --allow-stage-publish -y; done
```
