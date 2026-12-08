# Contributing to automate-now

## Development setup

```bash
git clone https://github.com/mdirshadengineer/automate-now.git
cd automate-now
bun install
```

## Branching

Work trunk-based on `main`. There is no long-lived `dev` branch.

1. Branch from the latest `main` (`feature/...`, `fix/...`, etc.).
2. Open a pull request into `main`.
3. Wait for CI (types, codestyle, build, PR title).
4. Squash-merge when green. The PR title becomes the commit on `main`.

CI on the pull request is the merge gate. Package publish is separate — see [PUBLISHING.md](PUBLISHING.md).

## Commit messages

Local commits and pull request titles use [Conventional Commits](https://www.conventionalcommits.org/). `bun install` installs a `commit-msg` hook that runs commitlint.

Main is squash-merged, so the pull request title is the commit on main. The title is checked in CI with the same commitlint rules. Prefer titles like `feat: …`, `fix: …`, or `chore: …`.

## Changesets

If your PR changes a **public** package and should ship in the next npm release, add a changeset on the feature branch:

```bash
bunx changeset
```

Commit the new `.changeset/*.md` file with the code. Skip a changeset for private-only, docs, or CI-only work.

Do not edit `CHANGELOG.md` or package versions by hand in a feature PR. Release notes and version bumps are applied by the automated `chore: version packages` pull request. Details and anti-patterns: [PUBLISHING.md](PUBLISHING.md).

## Publishing

Package releases use Changesets under the `@automate-now` scope. See [PUBLISHING.md](PUBLISHING.md).
