import { defineConfig } from 'oxlint';

import { base } from './src/oxlint/index.ts';

export default defineConfig({
  extends: [base],
  ignorePatterns: ['dist/**', 'tests/fixtures/**'],
  overrides: [
    {
      // The cases hold code as strings, placeholders included.
      files: ['tests/cases/**'],
      rules: { 'no-template-curly-in-string': 'off' },
    },
  ],
});
