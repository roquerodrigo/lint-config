import type { RuleCases } from '../support/rule-cases.ts';

export const nestjsCases: RuleCases = {
  'typescript/no-extraneous-class': [
    {
      invalid: 'export class A {}',
      valid: 'declare const Module: () => ClassDecorator;\n\n@Module()\nexport class A {}',
    },
  ],
};
