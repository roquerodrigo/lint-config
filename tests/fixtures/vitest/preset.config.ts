import { defineConfig } from 'oxlint';

import { base, vitest } from '../../../src/oxlint/index.ts';

export default defineConfig({ extends: [base, vitest] });
