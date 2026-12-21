import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { base, nextjs, react } from '../src/oxlint/index.ts';
import prettierConfig from '../src/prettier.ts';

interface Diagnostic {
  code?: string;
  filename: string;
  message: string;
}

const oxlintBinary = fileURLToPath(new URL('../node_modules/.bin/oxlint', import.meta.url));

function codesIn(diagnostics: readonly Diagnostic[], filename: string): string[] {
  return diagnostics
    .filter((diagnostic) => diagnostic.filename === filename)
    .map(({ code, message }) => code ?? message)
    .toSorted((first, second) => first.localeCompare(second));
}

function diagnosticsOf(preset: string): Diagnostic[] {
  const fixtures = fileURLToPath(new URL(`fixtures/${preset}/`, import.meta.url));
  const run = spawnSync(oxlintBinary, ['-c', 'preset.config.ts', '-f', 'json', '.'], {
    cwd: fixtures,
    encoding: 'utf8',
  });
  const report: unknown = JSON.parse(run.stdout);
  assert.ok(typeof report === 'object' && report !== null && 'diagnostics' in report);
  assert.ok(Array.isArray(report.diagnostics));

  return report.diagnostics.map((diagnostic: Diagnostic) => ({
    code: diagnostic.code,
    filename: diagnostic.filename,
    message: diagnostic.message,
  }));
}

test('base reports the strict type-aware, sorting and convention rules', () => {
  const diagnostics = diagnosticsOf('base');

  assert.deepEqual(codesIn(diagnostics, 'violations.ts'), [
    '@stylistic(padding-line-between-statements)',
    'eslint(curly)',
    'perfectionist(sort-modules)',
    'perfectionist(sort-objects)',
    'typescript(explicit-function-return-type)',
    'typescript(explicit-member-accessibility)',
    'typescript(no-base-to-string)',
    'typescript(no-floating-promises)',
    'typescript(require-await)',
    'typescript(restrict-template-expressions)',
    'typescript(strict-boolean-expressions)',
    'Unused oxlint-disable directive (no problems were reported).',
  ]);
  assert.deepEqual(codesIn(diagnostics, 'clean.ts'), []);
});

test('react adds the hooks and accessibility rules', () => {
  const diagnostics = diagnosticsOf('react');

  assert.deepEqual(codesIn(diagnostics, 'violations.tsx'), [
    'jsx-a11y(alt-text)',
    'react-hooks(exhaustive-deps)',
    'react-hooks(rules-of-hooks)',
    'react(set-state-in-effect)',
  ]);
  assert.deepEqual(codesIn(diagnostics, 'clean.tsx'), []);
});

test('nextjs adds the Next.js rules', () => {
  const diagnostics = diagnosticsOf('nextjs');

  assert.deepEqual(codesIn(diagnostics, 'violations.tsx'), [
    'next(no-img-element)',
    'next(no-sync-scripts)',
  ]);
  assert.deepEqual(codesIn(diagnostics, 'clean.tsx'), []);
});

test('vitest reports focused, duplicated and empty tests', () => {
  const diagnostics = diagnosticsOf('vitest');

  assert.deepEqual(codesIn(diagnostics, 'violations.test.ts'), [
    'vitest(expect-expect)',
    'vitest(no-focused-tests)',
    'vitest(no-identical-title)',
  ]);
  assert.deepEqual(codesIn(diagnostics, 'clean.test.ts'), []);
});

test('nestjs keeps the imports and the empty classes dependency injection needs', () => {
  const diagnostics = diagnosticsOf('nestjs');

  assert.deepEqual(codesIn(diagnostics, 'violations.ts'), ['typescript(no-extraneous-class)']);
  assert.deepEqual(codesIn(diagnostics, 'clean.ts'), []);
});

test('base leaves the length of test callbacks alone', () => {
  assert.deepEqual(codesIn(diagnosticsOf('base'), 'long-suite.test.ts'), []);
});

test('the effective rules change only on purpose', (context) => {
  const fixtures = fileURLToPath(new URL('fixtures/nextjs/', import.meta.url));
  const run = spawnSync(oxlintBinary, ['-c', 'preset.config.ts', '--print-config'], {
    cwd: fixtures,
    encoding: 'utf8',
  });
  const { rules } = JSON.parse(run.stdout) as { rules: Record<string, unknown> };

  context.assert.snapshot(
    Object.entries(rules)
      .map(([rule, setting]) => `${rule} ${JSON.stringify(setting)}`)
      .toSorted(),
  );
});

test('the presets stack through extends', () => {
  assert.deepEqual(base.options, { reportUnusedDisableDirectives: 'error', typeAware: true });
  assert.deepEqual(react.plugins, ['react', 'jsx-a11y']);
  assert.deepEqual(nextjs.plugins, ['nextjs']);
});

test('prettier uses single quotes and a 100 column line', () => {
  assert.deepEqual(prettierConfig, { printWidth: 100, singleQuote: true });
});
