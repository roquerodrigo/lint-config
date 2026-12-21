# lint-config

Shared oxlint and Prettier configuration, published to npm as `@roquerodrigo/lint-config`. Public
repo, MIT-licensed. `README.md` is the user-facing spec; this file covers how the repository works.

## Layout

- `src/oxlint/` holds one preset per file (`base.ts`, `react.ts`, `nextjs.ts`, `vitest.ts`,
  `nestjs.ts`) and `index.ts`, the `./oxlint` entry point. `src/prettier.ts` is the `./prettier`
  entry point and `tsconfig.strict.json` the `./tsconfig` one, which `tsconfig.json` extends too.
- The package ships `dist/` and `tsconfig.strict.json`. `npm run build` writes `dist/`
  (`tsc -p tsconfig.build.json`, which rewrites the `.ts` import extensions). Node does not strip
  types under `node_modules`, so consumers must get JavaScript.
- `oxlint.config.ts` and `prettier.config.ts` make the repository lint itself with its own presets.
- `tests/fixtures/<preset>/` each hold a `preset.config.ts` (not named `oxlint.config.ts`, which
  oxlint would load as a nested config of the repository), a `tsconfig.json` for the type-aware
  rules, a `violations.*` file and a `clean.*` file. `tests/presets.test.ts` runs oxlint on each
  folder, compares the reported rules and keeps a snapshot of the effective ones.
- `tests/cases/` holds one invalid and one valid snippet, at least, for every rule a preset lists;
  `tests/rules.test.ts` fails when a rule has none. A rule with options gets a case per option.
- `tests/package.test.ts` lints a project with the tarball npm would publish.

## Conventions

- Strict over lenient: a rule goes in when it holds across the consuming projects; the code that
  breaks it is fixed there, not exempted here. Options that relax a strict rule are listed in the
  README with the reason.
- A rule covered by the correctness category is not listed again in `base.ts` unless it takes
  options.
- oxlint does not merge the strict options of typescript-eslint: an option left out falls back to the
  rule's own default, often the lenient one, so list every option.
- Changing a preset changes its cases, its fixtures and the README in the same commit.
- Commits are Conventional Commits; releases come from Release Autopilot (`release.yml`) and publish
  to npm through trusted publishing.

## Verify

`npm run lint`, `npm test` (90% coverage gate) and `npm run build`.
