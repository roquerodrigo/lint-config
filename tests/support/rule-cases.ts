import type { OxlintConfig } from 'oxlint';

import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export interface RuleCase {
  extension?: 'ts' | 'tsx';
  // Files the case imports, by the path relative to the case.
  files?: Record<string, string>;
  invalid: string;
  valid: string;
}

export type RuleCases = Record<string, readonly RuleCase[]>;

export interface RuleOutcome {
  invalidReports: boolean;
  rule: string;
  source: RuleCase;
  validReports: boolean;
}

type Preset = 'base' | 'nestjs' | 'nextjs' | 'react' | 'vitest';

interface Report {
  diagnostics: { code?: string; filename: string }[];
}

const repositoryRoot = fileURLToPath(new URL('../../', import.meta.url));

const diagnosticScopes: Record<string, string> = {
  nextjs: 'next',
};

const compilerOptions = {
  jsx: 'react-jsx',
  lib: ['ES2024', 'DOM', 'DOM.Iterable'],
  module: 'ESNext',
  moduleResolution: 'bundler',
  noEmit: true,
  skipLibCheck: true,
  strict: true,
  target: 'ES2024',
  types: ['node', 'react'],
};

export function enabledRules(preset: OxlintConfig): string[] {
  return Object.entries(preset.rules ?? {})
    .filter(([, setting]) => (Array.isArray(setting) ? setting[0] : setting) !== 'off')
    .map(([rule]) => rule);
}

// One oxlint run covers every case, since each run starts the type-aware linter.
export function lintRuleCases(presets: readonly Preset[], cases: RuleCases): RuleOutcome[] {
  const workspace = mkdtempSync(path.join(tmpdir(), 'lint-config-'));
  try {
    writeWorkspace(workspace, presets);
    const written = writeCases(workspace, cases);
    const reported = reportedCodes(workspace);

    return written.map(({ directory, rule, source }) => {
      const reports = (kind: 'invalid' | 'valid'): boolean =>
        reported.get(`${directory}/${kind}`)?.has(diagnosticCode(rule)) ?? false;

      return {
        invalidReports: reports('invalid'),
        rule,
        source,
        validReports: reports('valid'),
      };
    });
  } finally {
    rmSync(workspace, {
      force: true,
      recursive: true,
    });
  }
}

function diagnosticCode(rule: string): string {
  const separator = rule.lastIndexOf('/');
  if (separator === -1) {
    return `eslint(${rule})`;
  }
  const scope = rule.slice(0, separator);

  return `${diagnosticScopes[scope] ?? scope}(${rule.slice(separator + 1)})`;
}

function isReport(value: unknown): value is Report {
  return (
    typeof value === 'object' &&
    value !== null &&
    'diagnostics' in value &&
    Array.isArray(value.diagnostics)
  );
}

function reportedCodes(workspace: string): Map<string, Set<string>> {
  const run = spawnSync(
    path.join(repositoryRoot, 'node_modules/.bin/oxlint'),
    ['-c', 'preset.config.ts', '-f', 'json', 'cases'],
    {
      cwd: workspace,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    },
  );
  const report: unknown = JSON.parse(run.stdout);
  if (!isReport(report)) {
    throw new Error(`oxlint printed no report: ${run.stdout.slice(0, 200)}`);
  }
  const codes = new Map<string, Set<string>>();
  // An unused disable directive is reported without a code.
  for (const { code = '', filename } of report.diagnostics) {
    const kind = path.dirname(filename);
    codes.set(kind, (codes.get(kind) ?? new Set()).add(code.replace('react-hooks(', 'react(')));
  }

  return codes;
}

function writeCases(
  workspace: string,
  cases: RuleCases,
): { directory: string; rule: string; source: RuleCase }[] {
  return Object.entries(cases).flatMap(([rule, sources]) =>
    sources.map((source, index) => {
      const directory = `cases/${rule.replaceAll('/', '-')}/${index}`;
      for (const kind of ['invalid', 'valid'] as const) {
        const folder = path.join(workspace, directory, kind);
        mkdirSync(folder, { recursive: true });
        writeFileSync(path.join(folder, `main.${source.extension ?? 'ts'}`), `${source[kind]}\n`);
        for (const [name, content] of Object.entries(source.files ?? {})) {
          writeFileSync(path.join(folder, name), `${content}\n`);
        }
      }

      return {
        directory,
        rule,
        source,
      };
    }),
  );
}

function writeWorkspace(workspace: string, presets: readonly Preset[]): void {
  const source = path.join(repositoryRoot, 'src/oxlint/index.ts');
  symlinkSync(path.join(repositoryRoot, 'node_modules'), path.join(workspace, 'node_modules'));
  writeFileSync(
    path.join(workspace, 'preset.config.ts'),
    `import { ${presets.join(', ')} } from '${source}';\n\nexport default { extends: [${presets.join(', ')}] };\n`,
  );
  writeFileSync(
    path.join(workspace, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions,
      include: ['cases'],
    }),
  );
}
