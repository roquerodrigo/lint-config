import type { RuleCases } from '../support/rule-cases.ts';

export const importCases: RuleCases = {
  'import/first': [
    {
      files: { 'a.ts': 'export const a = 1;\nexport const b = 2;' },
      invalid: "export const c = 1;\nimport { a } from './a';\nexport { a };",
      valid: "import { a } from './a';\n\nexport const c = a;",
    },
  ],
  'import/newline-after-import': [
    {
      files: { 'a.ts': 'export const a = 1;\nexport const b = 2;' },
      invalid: "import { a } from './a';\nexport const c = a;",
      valid: "import { a } from './a';\n\nexport const c = a;",
    },
  ],
  'import/no-cycle': [
    {
      files: {
        'cycle.ts': "import { main } from './main';\n\nexport const a = main;",
        'plain.ts': 'export const b = 1;',
      },
      invalid: "import { a } from './cycle';\n\nexport const main = 1;\nexport const c = a;",
      valid: "import { b } from './plain';\n\nexport const main = b;",
    },
  ],
  'import/no-duplicates': [
    {
      files: { 'a.ts': 'export const a = 1;\nexport const b = 2;' },
      invalid: "import { a } from './a';\nimport { b } from './a';\n\nexport const c = a + b;",
      valid: "import { a, b } from './a';\n\nexport const c = a + b;",
    },
  ],
  'import/no-empty-named-blocks': [
    {
      files: { 'a.ts': 'export const a = 1;\nexport const b = 2;' },
      invalid: "import {} from './a';\n\nexport const c = 1;",
      valid: "import { a } from './a';\n\nexport const c = a;",
    },
  ],
  'import/no-mutable-exports': [
    {
      invalid: 'export let a = 1;\na = 2;',
      valid: 'export const a = 1;',
    },
  ],
  'import/no-self-import': [
    {
      invalid: "import { a as b } from './main';\n\nexport const a = 1;\nexport const c = b;",
      valid: 'export const a = 1;',
    },
  ],
};
