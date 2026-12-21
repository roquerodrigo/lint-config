import type { RuleCases } from '../support/rule-cases.ts';

export const reactCases: RuleCases = {
  'react/rules-of-hooks': [
    {
      extension: 'tsx',
      invalid:
        "import { useState } from 'react';\n\nexport function useFlag(on: boolean): boolean {\n  if (on) {\n    return useState(false)[0];\n  }\n\n  return false;\n}",
      valid:
        "import { useState } from 'react';\n\nexport function useFlag(): boolean {\n  return useState(false)[0];\n}",
    },
  ],
};
