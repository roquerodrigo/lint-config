# lint-config

Shared [oxlint](https://oxc.rs/docs/guide/usage/linter), [Prettier](https://prettier.io) and compiler
configuration for TypeScript projects. The rules are strict and type-aware: oxlint checks them on
TypeScript 7.1 through [`tsrs`](https://github.com/oxc-project/tsrs), so a project can run the
TypeScript 7 compiler without typescript-eslint.

## Install

```sh
npm install --save-dev @roquerodrigo/lint-config oxlint prettier typescript
```

`tsrs`, `eslint-plugin-perfectionist` and `@stylistic/eslint-plugin` come with the package.
Node 24 or later is required.

pnpm keeps transitive dependencies out of the root `node_modules`, where oxlint looks for `tsrs`, so
a pnpm project hoists it in `pnpm-workspace.yaml`:

```yaml
publicHoistPattern: ['tsrs']
```

## Use

`oxlint.config.ts` stacks the presets the project needs:

```ts
import { base, react } from '@roquerodrigo/lint-config/oxlint';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base, react],
  ignorePatterns: ['dist/**'],
});
```

`package.json` points Prettier at the shared configuration and keeps the lint script check-only:

```json
{
  "prettier": "@roquerodrigo/lint-config/prettier",
  "scripts": {
    "lint": "tsc --noEmit && oxlint && prettier --check .",
    "format": "oxlint --fix && prettier --write ."
  }
}
```

`format` runs oxlint first: its fixes break objects into lines and Prettier settles the indentation.
Deeply nested objects may need a second run, since overlapping fixes are applied one at a time.

oxlint finds the `tsconfig.json` of every file on its own; the type-aware rules read it.

`tsconfig.json` extends the compiler options the rules count on:

```json
{ "extends": "@roquerodrigo/lint-config/tsconfig" }
```

They are `strict`, `noImplicitOverride` and `noUncheckedIndexedAccess`. Without the last one,
TypeScript says `items[0]` always exists and `no-unnecessary-condition` asks to remove the check for a
missing item.

Files another tool writes stay out of Prettier through `.prettierignore`, so the two never undo
each other: the changelog of a release tool, or workflow files delivered verbatim.

## Presets

- **`base`**
  - The correctness category of oxlint, typescript, unicorn, oxc and import, and every rule of
    typescript-eslint `strictTypeChecked` and `stylisticTypeChecked` that oxlint implements.
  - Conditions that compare numbers (`strict-boolean-expressions`), since 0 is a value: objects,
    strings and booleans, nullable or not, may still be tested directly.
  - No assertion to a narrower type (`no-unsafe-type-assertion`): data from outside is checked with a
    type guard. Test files may assert, since a fake only has the members a test uses.
  - Errors that keep their cause and always carry a message, no reassigned parameters, callbacks that
    always return, and copies instead of in-place `sort` and `reverse`.
  - Imports first and without cycles, duplicates or the bare names of Node modules.
  - perfectionist `recommended-natural`, a blank line before every `return` that follows a statement,
    `curly: all`, `eqeqeq` (null comparisons allowed), `no-else-return` and `no-nested-ternary`.
  - One property per line in interfaces and in objects with two or more properties. Destructuring,
    imports and inline types stay as Prettier lays them out. A blank line between properties starts a
    new group, sorted on its own.
  - Explicit return types (expressions excepted), no `public` modifier, `consistent-type-imports`,
    `prefer-readonly`, `switch-exhaustiveness-check` and `no-shadow`.
  - `max-depth` 3, `max-params` 5 and `max-lines-per-function` 100, test files excepted.
  - Disable comments that no longer silence anything are errors.
- **`react`**: the correctness rules of React, React Hooks and jsx-a11y, `rules-of-hooks`, and rules
  against components defined during render, context values rebuilt on every render, state derived in
  effects, buttons without a `type`, unsafe links and frames, and redundant JSX.
- **`nextjs`**: every Next.js rule oxlint implements.
- **`vitest`**: the correctness rules of vitest and no repeated titles, so a focused or empty test
  does not reach CI. Methods may be passed to `expect` in `*.test.*` and `*.spec.*` files.
- **`nestjs`**: for projects with `emitDecoratorMetadata`. `consistent-type-imports` is off, because
  its fix turns an injected class into a type and leaves nothing to inject at runtime, and a class
  that only carries a decorator is accepted.

A few options keep the strict rules practical: numbers, and nothing else beyond strings, are allowed
in template literals, `node:test` calls may float their promises, and promise-returning functions may be passed to JSX
attributes.

Prettier uses a 100 column line, single quotes, one JSX attribute per line when there are two or more,
and trailing commas wherever the syntax allows them in multi-line code.

## Contributing

`npm run lint`, `npm test` and `npm run build` must pass. Every rule a preset lists has a case under
`tests/cases/`, with code the rule must report and code it must accept; a rule without one fails the
tests. `tests/fixtures/<preset>/` checks the presets as a whole: `violations.*` lists the rules the
preset must report and `clean.*` must report nothing. When the effective rules change on purpose, an
oxlint upgrade included, `npm run test:update` rewrites their snapshot.
