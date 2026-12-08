# @automate-now/typescript

Shared TypeScript config for this repo. Everything starts from [base.json](base.json).

```text
base.json                          # Bun defaults (strict, noEmit, bundler, …)
  └── next-base.json               # DOM libs; Node types (no Bun)
        ├── nextjs.json            # apps/web — Next plugin, jsx: preserve
        └── react-library.json     # packages/ui — jsx: react-jsx
```

[base.json](base.json) sets `noEmit` so packages run TypeScript directly with Bun. A package that must emit declarations overrides `noEmit` and `allowImportingTsExtensions` in its own tsconfig.

[next-base.json](next-base.json) extends `base.json` and only adapts what browser/Next packages need (DOM libs, Node types instead of Bun, no `.ts` import extensions). [nextjs.json](nextjs.json) and [react-library.json](react-library.json) extend that for the app and shared UI package.
