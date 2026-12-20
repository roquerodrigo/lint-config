import { defineConfig } from 'oxlint';

import { base } from './src/oxlint/index.ts';

export default defineConfig({
  extends: [base],
  ignorePatterns: ['dist/**', 'tests/fixtures/**'],
});
