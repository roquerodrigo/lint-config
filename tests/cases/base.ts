import type { RuleCases } from '../support/rule-cases.ts';

import { coreCases } from './core.ts';
import { perfectionistCases } from './perfectionist.ts';
import { typescriptCases } from './typescript.ts';

export const baseCases: RuleCases = { ...coreCases, ...perfectionistCases, ...typescriptCases };
