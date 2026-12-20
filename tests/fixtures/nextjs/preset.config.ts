import { defineConfig } from 'oxlint';

import { base, nextjs, react } from '../../../src/oxlint/index.ts';

export default defineConfig({ extends: [base, react, nextjs] });
