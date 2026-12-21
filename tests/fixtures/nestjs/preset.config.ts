import { defineConfig } from 'oxlint';

import { base, nestjs } from '../../../src/oxlint/index.ts';

export default defineConfig({ extends: [base, nestjs] });
