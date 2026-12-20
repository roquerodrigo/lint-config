import { defineConfig } from 'oxlint';

import { base, react } from '../../../src/oxlint/index.ts';

export default defineConfig({ extends: [base, react] });
