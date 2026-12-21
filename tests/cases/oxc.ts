import type { RuleCases } from '../support/rule-cases.ts';

export const oxcCases: RuleCases = {
  'oxc/approx-constant': [
    {
      invalid: 'export const a = 3.141592;',
      valid: 'export const a = Math.PI;',
    },
  ],
  'oxc/misrefactored-assign-op': [
    {
      invalid:
        'export function f(a: number, b: number): number {\n  let c = a;\n  c += c + b;\n\n  return c;\n}',
      valid:
        'export function f(a: number, b: number): number {\n  let c = a;\n  c += b;\n\n  return c;\n}',
    },
  ],
  'oxc/no-accumulating-spread': [
    {
      invalid:
        'export const f = (a: string[]): Record<string, 1> =>\n  a.reduce<Record<string, 1>>((b, c) => ({ ...b, [c]: 1 }), {});',
      valid:
        'export const f = (a: string[]): Record<string, number> =>\n  Object.fromEntries(a.map((b) => [b, 1]));',
    },
  ],
};
