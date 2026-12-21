import type { OxlintConfig } from 'oxlint';

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { base, react } from '../src/oxlint/index.ts';
import { baseCases } from './cases/base.ts';
import { reactCases } from './cases/react.ts';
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
    { invalidNotReported: [], validReported: [] },
  );
}

test('every rule base turns on has a case', () => {
  assertEveryRuleHasACase(base, baseCases);
});

test('base reports the invalid cases and accepts the valid ones', () => {
  assertOutcomes(lintRuleCases(['base'], baseCases));
});

test('every rule react turns on has a case', () => {
  assertEveryRuleHasACase(react, reactCases);
});

test('react reports the invalid cases and accepts the valid ones', () => {
  assertOutcomes(lintRuleCases(['base', 'react'], reactCases));
});
