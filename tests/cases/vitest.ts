import type { RuleCases } from '../support/rule-cases.ts';

export const vitestCases: RuleCases = {
  'vitest/no-identical-title': [
    {
      invalid:
        "import { expect, it } from 'vitest';\n\nit('a', () => {\n  expect(1).toBe(1);\n});\nit('a', () => {\n  expect(2).toBe(2);\n});",
      valid:
        "import { expect, it } from 'vitest';\n\nit('a', () => {\n  expect(1).toBe(1);\n});\nit('b', () => {\n  expect(2).toBe(2);\n});",
    },
  ],
};
