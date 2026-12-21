# Changelog

## [1.2.0](https://github.com/roquerodrigo/lint-config/compare/v1.1.0...v1.2.0) (2026-12-21)

### Improvements

- The base preset now enables the no-unsafe-type-assertion rule, so assertions to a narrower type are reported as errors and external data needs a type guard; test files are exempt and may still assert. ([#14](https://github.com/roquerodrigo/lint-config/pull/14))

## [1.1.0](https://github.com/roquerodrigo/lint-config/compare/v1.0.1...v1.1.0) (2026-12-21)

Adds vitest and nestjs presets, a shared strict tsconfig, many more base and react rules, and one-property-per-line formatting.

### New features

- The base preset enables 54 more rules, including import cycles, error causes, parameter reassignment and number checks in conditions, and reports unused disable comments; existing projects may see new errors. ([#8](https://github.com/roquerodrigo/lint-config/pull/8))
- The react preset enables 16 more rules, such as components defined during render, context values rebuilt on every render, buttons without a type and unsafe links. ([#8](https://github.com/roquerodrigo/lint-config/pull/8))
- New vitest preset reports focused, empty and repeated tests and allows passing methods to expect in test files. ([#9](https://github.com/roquerodrigo/lint-config/pull/9))
- New nestjs preset keeps injected classes as value imports and accepts classes that only carry a decorator. ([#9](https://github.com/roquerodrigo/lint-config/pull/9))
- New tsconfig entry point shares the strict, noImplicitOverride and noUncheckedIndexedAccess compiler options that the rules rely on; extending it is optional. ([#11](https://github.com/roquerodrigo/lint-config/pull/11))

### Improvements

- The react preset no longer lists exhaustive-deps separately, since the correctness category already enables it, and the README documents the pnpm hoisting needed to find tsrs. ([#7](https://github.com/roquerodrigo/lint-config/pull/7))
- The base preset no longer limits the length of functions in test and spec files. ([#9](https://github.com/roquerodrigo/lint-config/pull/9))
- Objects with two or more properties and every interface now put one property per line, and a blank line between properties starts a separately sorted group. ([#10](https://github.com/roquerodrigo/lint-config/pull/10))
- The Prettier config now uses one JSX attribute per line, trailing commas everywhere and preserved object wrapping; run oxlint --fix before prettier --write in the format script. ([#10](https://github.com/roquerodrigo/lint-config/pull/10))
- The maximum function length in the base preset goes from 80 to 100 lines. ([#10](https://github.com/roquerodrigo/lint-config/pull/10))

### Bug fixes

- The template literal rule now reports undefined, null, booleans, any and regular expressions in template strings; only strings and numbers are accepted. ([#7](https://github.com/roquerodrigo/lint-config/pull/7))

## [1.0.1](https://github.com/roquerodrigo/lint-config/compare/v1.0.0...v1.0.1) (2026-12-20)

### Improvements

- This release brings internal maintenance only, with no change for those who install the package. ([#4](https://github.com/roquerodrigo/lint-config/pull/4), [#5](https://github.com/roquerodrigo/lint-config/pull/5))

## 1.0.0 (2026-12-20)

First release of shared oxlint presets and a Prettier configuration for strict, type-aware TypeScript linting.

### New features

- Adds shared oxlint presets (base, react and nextjs) with strict, type-aware rules that run on TypeScript 7.1 through tsrs. ([#1](https://github.com/roquerodrigo/lint-config/pull/1))
- Adds a shared Prettier configuration using single quotes and a 100 column line width, available as the prettier entry point. ([#1](https://github.com/roquerodrigo/lint-config/pull/1))
