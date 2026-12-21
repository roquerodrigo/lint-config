import type { RuleCases } from '../support/rule-cases.ts';

export const unicornCases: RuleCases = {
  'unicorn/catch-error-name': [
    {
      invalid:
        'export function f(a: () => void): void {\n  try {\n    a();\n  } catch (failure) {\n    console.log(failure);\n  }\n}',
      valid:
        'export function f(a: () => void): void {\n  try {\n    a();\n  } catch (error) {\n    console.log(error);\n  }\n}',
    },
  ],
  'unicorn/error-message': [
    {
      invalid: 'export const f = (): never => {\n  throw new Error();\n};',
      valid: "export const f = (): never => {\n  throw new Error('a');\n};",
    },
  ],
  'unicorn/no-abusive-eslint-disable': [
    {
      invalid: '/* eslint-disable */\nexport const a = 1;',
      valid: 'export const a = 1;',
    },
  ],
  'unicorn/no-accessor-recursion': [
    {
      invalid: 'export class A {\n  get b(): number {\n    return this.b;\n  }\n}',
      valid:
        'export class A {\n  private readonly c = Math.random();\n  get b(): number {\n    return this.c;\n  }\n}',
    },
  ],
  'unicorn/no-array-fill-with-reference-type': [
    {
      invalid: 'export const f = (a: number[][]): number[][] => a.fill([]);',
      valid: 'export const f = (a: number[]): number[] => a.fill(0);',
    },
  ],
  'unicorn/no-array-reverse': [
    {
      invalid: 'export const f = (a: number[]): number[] => a.reverse();',
      valid: 'export const f = (a: number[]): number[] => a.toReversed();',
    },
  ],
  'unicorn/no-array-sort': [
    {
      invalid: 'export const f = (a: string[]): string[] => a.sort();',
      valid: 'export const f = (a: string[]): string[] => a.toSorted();',
    },
  ],
  'unicorn/no-instanceof-builtins': [
    {
      invalid: 'export const f = (a: unknown): boolean => a instanceof Array;',
      valid: 'export const f = (a: unknown): boolean => Array.isArray(a);',
    },
  ],
  'unicorn/no-object-as-default-parameter': [
    {
      invalid: 'export const f = (a = { b: 1 }): number => a.b;',
      valid: 'export const f = ({ b = 1 }: { b?: number }): number => b;',
    },
  ],
  'unicorn/no-typeof-undefined': [
    {
      invalid: "export const f = (a?: string): boolean => typeof a === 'undefined';",
      valid: 'export const f = (a?: string): boolean => a === undefined;',
    },
  ],
  'unicorn/no-useless-promise-resolve-reject': [
    {
      invalid:
        'export const f = async (a: Promise<number>): Promise<number> => {\n  await a;\n\n  return Promise.resolve(1);\n};',
      valid:
        'export const f = async (a: Promise<number>): Promise<number> => {\n  await a;\n\n  return 1;\n};',
    },
  ],
  'unicorn/prefer-array-flat-map': [
    {
      invalid: 'export const f = (a: number[]): number[] => a.map((b) => [b, b]).flat();',
      valid: 'export const f = (a: number[]): number[] => a.flatMap((b) => [b, b]);',
    },
  ],
  'unicorn/prefer-array-some': [
    {
      invalid: 'export const f = (a: number[]): boolean => a.filter((b) => b > 1).length > 0;',
      valid: 'export const f = (a: number[]): boolean => a.some((b) => b > 1);',
    },
  ],
  'unicorn/prefer-at': [
    {
      invalid: 'export const f = (a: number[]): number | undefined => a[a.length - 1];',
      valid: 'export const f = (a: number[]): number | undefined => a.at(-1);',
    },
  ],
  'unicorn/prefer-node-protocol': [
    {
      invalid: "export { sep } from 'path';",
      valid: "export { sep } from 'node:path';",
    },
  ],
  'unicorn/prefer-number-properties': [
    {
      invalid: 'export const f = (a: string): number => parseFloat(a);',
      valid: 'export const f = (a: string): number => Number.parseFloat(a);',
    },
  ],
  'unicorn/prefer-set-has': [
    {
      invalid:
        "export function f(a: string[]): boolean[] {\n  const b = ['c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm'];\n\n  return a.map((c) => b.includes(c));\n}",
      valid:
        "export function f(a: string[]): boolean[] {\n  const b = new Set(['c', 'd']);\n\n  return a.map((c) => b.has(c));\n}",
    },
  ],
  'unicorn/prefer-structured-clone': [
    {
      invalid: 'export const f = (a: { b: 1 }): unknown => JSON.parse(JSON.stringify(a));',
      valid: 'export const f = (a: { b: 1 }): unknown => structuredClone(a);',
    },
  ],
  'unicorn/throw-new-error': [
    {
      invalid: "export const f = (): never => {\n  throw Error('a');\n};",
      valid: "export const f = (): never => {\n  throw new Error('a');\n};",
    },
  ],
};
