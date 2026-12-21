import type { RuleCases } from '../support/rule-cases.ts';

import { coreCases } from './core.ts';
import { importCases } from './import.ts';
import { oxcCases } from './oxc.ts';
import { perfectionistCases } from './perfectionist.ts';
import { typescriptCases } from './typescript.ts';
import { unicornCases } from './unicorn.ts';

export const baseCases: RuleCases = {
  ...coreCases,
  ...importCases,
  ...oxcCases,
  ...perfectionistCases,
  ...typescriptCases,
  ...unicornCases,
};
