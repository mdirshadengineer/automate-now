# @automate-now/typescript

Shared TypeScript configs for Bun, Next.js, and React library packages.

## Install

```bash
npm install -D @automate-now/typescript
```

## Usage

Point your package `tsconfig.json` at one of the presets:

```json
{
  "extends": "@automate-now/typescript/base.json"
}
```

Other presets:

- `@automate-now/typescript/next-base.json` — DOM libs and Node types
- `@automate-now/typescript/nextjs.json` — Next.js apps
- `@automate-now/typescript/react-library.json` — React libraries

## Preset tree

```text
base.json                          # Bun defaults (strict, noEmit, bundler, …)
  └── next-base.json               # DOM libs; Node types (no Bun)
        ├── nextjs.json            # Next plugin, jsx: preserve
        └── react-library.json     # jsx: react-jsx
```

`base.json` sets `noEmit` so packages can run TypeScript directly with Bun. A package that must emit declarations overrides `noEmit` and `allowImportingTsExtensions` in its own tsconfig.
