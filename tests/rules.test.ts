import type { OxlintConfig } from 'oxlint';

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { base, nestjs, react, vitest } from '../src/oxlint/index.ts';
import { baseCases } from './cases/base.ts';
import { nestjsCases } from './cases/nestjs.ts';
import { reactCases } from './cases/react.ts';
import { vitestCases } from './cases/vitest.ts';
import { enabledRules, lintRuleCases, type RuleCases } from './support/rule-cases.ts';

function assertEveryRuleHasACase(preset: OxlintConfig, cases: RuleCases): void {
  assert.deepEqual(Object.keys(cases).toSorted(), enabledRules(preset).toSorted());
}

function assertOutcomes(outcomes: ReturnType<typeof lintRuleCases>): void {
  const describe = ({ rule, source }: (typeof outcomes)[number], code: string): string =>
    `${rule}: ${code || JSON.stringify(source)}`;
  assert.deepEqual(
    {
      invalidNotReported: outcomes
        .filter((outcome) => !outcome.invalidReports)
        .map((outcome) => describe(outcome, outcome.source.invalid)),
      validReported: outcomes
        .filter((outcome) => outcome.validReports)
        .map((outcome) => describe(outcome, outcome.source.valid)),
    },
    {
      invalidNotReported: [],
      validReported: [],
    },
  );
}

const presets = [
  {
    cases: baseCases,
    name: 'base',
    preset: base,
    stack: ['base'],
  },
  {
    cases: nestjsCases,
    name: 'nestjs',
    preset: nestjs,
    stack: ['base', 'nestjs'],
  },
  {
    cases: reactCases,
    name: 'react',
    preset: react,
    stack: ['base', 'react'],
  },
  {
    cases: vitestCases,
    name: 'vitest',
    preset: vitest,
    stack: ['base', 'vitest'],
  },
] as const;

for (const { cases, name, preset, stack } of presets) {
  test(`every rule ${name} turns on has a case`, () => {
    assertEveryRuleHasACase(preset, cases);
  });

  test(`${name} reports the invalid cases and accepts the valid ones`, () => {
    assertOutcomes(lintRuleCases(stack, cases));
  });
}
