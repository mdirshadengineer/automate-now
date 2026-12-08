# Publishing packages

Releases use [Changesets](https://github.com/changesets/changesets) and [`.github/workflows/release.yml`](workflows/release.yml). Commitlint checks pull request titles. It does not publish to npm.

All public packages publish under the **`@automate-now`** scope (npm organization `automate-now`):

Example packages:
* TypeScript configs → `@automate-now/typescript` (`packages/typescript/pkg`)
* CLI → `@automate-now/cli` (when added)
* SDK → `@automate-now/sdk` (when added)

Other workspace packages stay private, so a release with no changeset still publishes nothing.

## One-time setup on your npm account

1. Turn on two-factor authentication for the account.
2. Create the npm organization `automate-now` if it does not exist. Scoped packages use `@automate-now/<package>`. A free account can publish that scope only with public access.
3. In the GitHub repo, open Settings, Actions, General, and enable **Allow GitHub Actions to create and approve pull requests**.

Do not create an `NPM_TOKEN` secret. Later publishes use npm trusted publishing.

## One-time setup already in the repo

These are already present:

* `@changesets/cli` and `@changesets/changelog-github`
* [`.changeset/config.json`](../.changeset/config.json) with `"access": "public"` and `"baseBranch": "main"`
* [`.github/workflows/release.yml`](workflows/release.yml)

## Make a package publishable

Do this on the workspace package (`packages/<name>/package.json`), which is what Changesets versions.

1. Set `"private": false`.
2. Set `"name"` to `@automate-now/<name>` and a starting `"version"` such as `0.0.0`. The CLI must be `@automate-now/cli`.
3. Set `publishConfig.access` to `public`.
4. Set `repository` so npm provenance matches GitHub Actions (required when provenance is on). Example for a `pkg/` package:

```json
"repository": {
  "type": "git",
  "url": "https://github.com/mdirshadengineer/automate-now.git",
  "directory": "packages/<name>/pkg"
}
```

5. Point `files` and `exports` at the built output consumers install. Include `CHANGELOG.md` and `LICENSE.txt` in `files` (copy the repo root `LICENSE.txt` into `packages/<name>/pkg/`). Changesets writes `CHANGELOG.md` into that `pkg/` directory on version. Add a `build` script that Turbo already runs via the root `build` task.
6. Put peer dependencies such as `react` in `peerDependencies` when the app and the library must share one copy.
7. Add the public readme. If the package uses the `pkg/` layout, also add `packages/*/pkg` to the Bun `workspaces` list. Changesets ignores a nested `pkg/package.json` until that directory is a workspace.

Leave `apps/web` private. Leave `@automate-now/ui` private until it has a build and a public API. Publish `@automate-now/typescript` from `packages/typescript/pkg`.

## First publish and trusted publishing

Trusted publishing can be attached only after the package exists on npm. For a **new** package (for example `@automate-now/cli`), from that package directory after `npm login`:

```bash
npm publish --access public --provenance=false
```

Then on npmjs.com open the package, Settings, Trusted Publisher, GitHub Actions:

* Organization or user: `mdirshadengineer`
* Repository: `automate-now`
* Workflow filename: `release.yml` (the filename only)
* **Allow direct `npm publish`**. New trusted publishers default to staged publish, which this workflow does not use. A staged-only publisher leaves versions like `x.y.z-stage` on the registry and CI publish fails for `latest`.

Confirm the publisher anytime with:

```bash
npm trust list @automate-now/<package>
```

If the GitHub repository is private, set `NPM_CONFIG_PROVENANCE: false` on the publish job before the next release. Provenance from a private repository is rejected. A public repository can keep provenance on.

## Each change you want in a release

On a feature branch:

```bash
bunx changeset
```

Pick the public package and the bump. Commit the new file under `.changeset/` with the code change. The squash merge onto main must include that file.

Pushing that commit to `main` makes the release workflow open a pull request titled `chore: version packages`. That title passes commitlint. The pull request bumps versions, writes `CHANGELOG.md`, and removes the consumed `.changeset/*.md` files.

Merge that pull request. The next push to `main` packs the built packages and publishes them with the GitHub Actions identity. It also pushes git tags and opens GitHub releases. No npm token is involved.

### Changelog discipline

* Never hand-edit `CHANGELOG.md` or package `version` fields in a feature PR. Only the version PR does that.
* One changeset per intentional release note, not one per local commit. Squash merge is fine; the `.changeset` file is what matters.
* No changeset for private-only, docs, or CI-only work.
* Do not put version bumps or changelog edits into feature PRs. If you see them in the feature diff, strip them.
* Treat `chore: version packages` as bot-owned. Do not rebase or amend it into a feature branch. If it goes stale after more merges to `main`, close it and let the next push recreate it — do not rewrite it by hand.

## Web app vs packages

The website and the npm packages ship on different clocks. Changesets versions public packages only.

* Each public package has its own `CHANGELOG.md` beside the published `package.json` (`packages/<name>/pkg/CHANGELOG.md`). The version PR writes it. There is no root changelog, and the site is not given a version in lockstep with packages.
* A git tag such as `@automate-now/random@0.0.2` and a GitHub Release are created when publish succeeds. Install that tag in another project to reproduce a package bug. For the site, use the Vercel deployment tied to the git SHA: the pull request preview while you test, and the production deployment of `main` once it is live. Roll back by promoting an older Vercel deployment.
* `release.yml` runs only on `main` (`baseBranch` in `.changeset/config.json`). A changeset can sit on `dev` while you test the site. npm stays unchanged until that commit is on `main` and you merge `chore: version packages`.
* After that version PR merges, merge `main` back into `dev` so the version bump does not conflict with the next feature. Leave the version PR targeted at `main`.
* Publish a snapshot (`0.0.2-beta-<sha>`) only when another repository must install the package before it is `latest`. Skip that for the site. It already runs workspace source on its Vercel preview.

## What you should see

* A pull request that does not touch a public package, and has no changeset file, merges without a version pull request.
* A pull request that changes a public package needs a changeset file or the release will not include it.
* While every package is private, `release.yml` finishes in the `none` mode and publishes nothing.
* Feature merge (with changeset) → version PR → merge version PR → npm publish.
