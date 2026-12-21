import type { RuleCases } from '../support/rule-cases.ts';

const statements = (count: number): string => '  console.log(1);\n'.repeat(count);

export const coreCases: RuleCases = {
  '@stylistic/padding-line-between-statements': [
    {
      invalid: 'export const f = (): number => {\n  const a = 1;\n  return a;\n};',
      valid: 'export const f = (): number => {\n  const a = 1;\n\n  return a;\n};',
    },
  ],
  curly: [
    {
      invalid: 'export function f(a: boolean): void {\n  if (a) console.log(a);\n}',
      valid: 'export function f(a: boolean): void {\n  if (a) {\n    console.log(a);\n  }\n}',
    },
  ],
  eqeqeq: [
    {
      invalid: 'export const f = (a: number): boolean => a == 1;',
      valid: 'export const f = (a: number): boolean => a === 1;',
    },
    {
      invalid: 'export const f = (a: string): boolean => a != "x";',
      valid: 'export const f = (a: null | string | undefined): boolean => a == null;',
    },
  ],
  'max-depth': [
    {
      invalid:
        'export function f(a: boolean): void {\n  if (a) { while (a) { for (;;) { if (a) { break; } } } }\n}',
      valid:
        'export function f(a: boolean): void {\n  if (a) { while (a) { if (a) { break; } } }\n}',
    },
  ],
  'max-lines-per-function': [
    {
      invalid: `export function f(): void {\n${statements(79)}}`,
      valid: `export function f(): void {\n${statements(78)}\n// comment\n}`,
    },
  ],
  'max-params': [
    {
      invalid:
        'export const f = (a: 1, b: 1, c: 1, d: 1, e: 1, g: 1): number => a + b + c + d + e + g;',
      valid: 'export const f = (a: 1, b: 1, c: 1, d: 1, e: 1): number => a + b + c + d + e;',
    },
  ],
  'no-array-constructor': [
    { invalid: 'export const a = new Array(1, 2);', valid: 'export const a = [1, 2];' },
  ],
  'no-case-declarations': [
    {
      invalid:
        'export function f(a: number): void {\n  switch (a) {\n    case 1:\n      const b = 1;\n      console.log(b);\n  }\n}',
      valid:
        'export function f(a: number): void {\n  switch (a) {\n    case 1: {\n      const b = 1;\n      console.log(b);\n    }\n  }\n}',
    },
  ],
  'no-else-return': [
    {
      invalid:
        'export function f(a: boolean): number {\n  if (a) {\n    return 1;\n  } else {\n    return 2;\n  }\n}',
      valid:
        'export function f(a: boolean): number {\n  if (a) {\n    return 1;\n  }\n\n  return 2;\n}',
    },
    {
      invalid:
        'export function f(a: number): number {\n  if (a === 1) {\n    return 1;\n  } else if (a === 2) {\n    return 2;\n  }\n\n  return 3;\n}',
      valid:
        'export function f(a: number): number {\n  if (a === 1) {\n    return 1;\n  }\n  if (a === 2) {\n    return 2;\n  }\n\n  return 3;\n}',
    },
  ],
  'no-empty': [
    {
      invalid: 'export function f(a: boolean): void {\n  if (a) {\n  }\n}',
      valid: 'export function f(a: boolean): void {\n  if (a) {\n    console.log(a);\n  }\n}',
    },
  ],
  'no-empty-function': [
    {
      invalid: 'export function f(): void {}',
      valid: 'export function f(): void {\n  // Nothing to release.\n}',
    },
  ],
  'no-fallthrough': [
    {
      invalid:
        'export function f(a: number): void {\n  switch (a) {\n    case 1:\n      console.log(1);\n    case 2:\n      console.log(2);\n  }\n}',
      valid:
        'export function f(a: number): void {\n  switch (a) {\n    case 1:\n      console.log(1);\n      break;\n    case 2:\n      console.log(2);\n  }\n}',
    },
  ],
  'no-nested-ternary': [
    {
      invalid: 'export const f = (a: boolean, b: boolean): number => (a ? 1 : b ? 2 : 3);',
      valid: 'export const f = (a: boolean): number => (a ? 1 : 2);',
    },
  ],
  'no-prototype-builtins': [
    {
      invalid: 'export const f = (a: object): boolean => a.hasOwnProperty("b");',
      valid: 'export const f = (a: object): boolean => Object.hasOwn(a, "b");',
    },
  ],
  'no-redeclare': [
    {
      invalid: 'export function f(): number {\n  var a = 1;\n  var a = 2;\n\n  return a;\n}',
      valid: 'export function f(): number {\n  const a = 1;\n\n  return a;\n}',
    },
  ],
  'no-regex-spaces': [
    { invalid: 'export const a = /b   c/;', valid: 'export const a = /b {3}c/;' },
  ],
  'no-shadow': [
    {
      invalid: 'export const a = 1;\nexport const f = (a: number): number => a;',
      valid: 'export const a = 1;\nexport const f = (b: number): number => b;',
    },
  ],
  'no-unexpected-multiline': [
    {
      invalid: 'const a = console.log\n(1);\nexport { a };',
      valid: 'const a = console.log(1);\nexport { a };',
    },
  ],
  'no-useless-assignment': [
    {
      invalid:
        'export function f(): number {\n  let a = 1;\n  console.log(a);\n  a = 2;\n\n  return 3;\n}',
      valid:
        'export function f(): number {\n  let a = 1;\n  console.log(a);\n  a = 2;\n\n  return a;\n}',
    },
  ],
  'no-useless-constructor': [
    {
      invalid: 'export class A {\n  b = 1;\n  constructor() {}\n}',
      valid: 'export class A {\n  b: number;\n  constructor() {\n    this.b = 1;\n  }\n}',
    },
  ],
  'no-var': [{ invalid: 'export var a = 1;', valid: 'export const a = 1;' }],
  'object-shorthand': [
    {
      invalid: 'const a = 1;\nexport const b = { a: a };',
      valid: 'const a = 1;\nexport const b = { a };',
    },
  ],
  'prefer-const': [
    {
      invalid: 'let a = 1;\nexport const b = a;',
      valid: 'let a = 1;\na += 1;\nexport const b = a;',
    },
  ],
  'prefer-rest-params': [
    {
      invalid: 'export function f(): unknown {\n  return arguments[0];\n}',
      valid: 'export function f(...values: unknown[]): unknown {\n  return values[0];\n}',
    },
  ],
  'prefer-spread': [
    {
      invalid: 'export const f = (a: number[]): number => Math.max.apply(Math, a);',
      valid: 'export const f = (a: number[]): number => Math.max(...a);',
    },
  ],
};
