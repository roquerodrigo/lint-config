import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const repositoryRoot = fileURLToPath(new URL('../', import.meta.url));
const installedDependencies = path.join(repositoryRoot, 'node_modules');
let project = '';

// Installs the tarball npm would publish into a project that only has the dependencies.
before(() => {
  project = mkdtempSync(path.join(tmpdir(), 'lint-config-package-'));
  const modules = path.join(project, 'node_modules');
  const installed = path.join(modules, '@roquerodrigo/lint-config');
  mkdirSync(installed, { recursive: true });
  for (const name of ['@stylistic', '@types', 'eslint-plugin-perfectionist', 'oxlint', 'tsrs']) {
    symlinkSync(path.join(installedDependencies, name), path.join(modules, name));
  }
  // oxlint finds the type-aware linter through the executables npm links.
  mkdirSync(path.join(modules, '.bin'));
  symlinkSync(
    path.join(installedDependencies, '.bin/tsrs-lint'),
    path.join(modules, '.bin/tsrs-lint'),
  );
  const packed = execFileSync('npm', ['pack', '--json', '--pack-destination', project], {
    cwd: repositoryRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  const tarball = /"filename":\s*"(?<name>[^"]+)"/.exec(packed)?.groups?.name;
  assert.ok(tarball !== undefined);
  execFileSync('tar', ['-xzf', path.join(project, tarball), '-C', installed, '--strip', '1']);
});

after(() => {
  rmSync(project, {
    force: true,
    recursive: true,
  });
});

test('the published package lints a project', () => {
  writeFileSync(
    path.join(project, 'oxlint.config.ts'),
    "import { base, nextjs, react } from '@roquerodrigo/lint-config/oxlint';\n\nexport default { extends: [base, react, nextjs] };\n",
  );
  writeFileSync(path.join(project, 'tsconfig.json'), '{ "include": ["main.ts"] }');
  writeFileSync(
    path.join(project, 'main.ts'),
    'export const a = async (b: Promise<void>): Promise<void> => {\n  b;\n  await b;\n};\n',
  );
  const run = spawnSync(
    path.join(installedDependencies, '.bin/oxlint'),
    ['-f', 'unix', 'main.ts'],
    {
      cwd: project,
      encoding: 'utf8',
    },
  );

  assert.match(run.stdout, /no-floating-promises/);
});

test('the published package configures Prettier', () => {
  writeFileSync(
    path.join(project, 'prettier.mjs'),
    "import config from '@roquerodrigo/lint-config/prettier';\n\nconsole.log(config.singleQuote);\n",
  );

  assert.equal(
    execFileSync('node', ['prettier.mjs'], {
      cwd: project,
      encoding: 'utf8',
    }).trim(),
    'true',
  );
});

test('the published package shares the compiler options', () => {
  writeFileSync(
    path.join(project, 'tsconfig.json'),
    '{ "extends": "@roquerodrigo/lint-config/tsconfig", "compilerOptions": { "noEmit": true, "types": [] }, "include": ["index.ts"] }',
  );
  writeFileSync(
    path.join(project, 'index.ts'),
    'export const first = (items: string[]): string => items[0];\n',
  );
  const run = spawnSync(path.join(installedDependencies, '.bin/tsc'), ['-p', project], {
    cwd: project,
    encoding: 'utf8',
  });

  assert.match(
    run.stdout,
    /index\.ts.*Type 'string \| undefined' is not assignable to type 'string'/,
  );
});
