import type { OxlintConfig } from 'oxlint';

import { TEST_FILES } from './test-files.ts';

// The correctness rules of vitest. Its mock type parameters rule is off, since vi.fn() infers them.
export const vitest: OxlintConfig = {
  overrides: [
    {
      files: TEST_FILES,
      // Assertions take methods without calling them: expect(queue.print).toHaveBeenCalled().
      rules: { 'typescript/unbound-method': 'off' },
    },
  ],
  plugins: ['vitest'],
  rules: {
    'vitest/no-identical-title': 'error',
    'vitest/require-mock-type-parameters': 'off',
  },
};
