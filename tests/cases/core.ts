import type { RuleCases } from '../support/rule-cases.ts';

const statements = (count: number): string => '  console.log(1);\n'.repeat(count);

export const coreCases: RuleCases = {
  '@stylistic/list-style': [
    {
      invalid: 'export const a = { b: 1, c: 2 };',
      valid: 'export const a = {\n  b: 1,\n  c: 2,\n};',
    },
    {
      invalid: 'export const a = [{ b: 1, c: 2 }];',
      valid: 'export const a = [{ b: 1 }, { b: 2 }];',
    },
    {
      invalid: 'export interface A { b: 1 }',
      valid: 'export const f = ({ b, c }: { b: 1; c: 1 }): number => b + c;',
    },
  ],
  '@stylistic/padding-line-between-statements': [
    {
      invalid: 'export const f = (): number => {\n  const a = 1;\n  return a;\n};',
      valid: 'export const f = (): number => {\n  const a = 1;\n\n  return a;\n};',
    },
  ],
  'array-callback-return': [
    {
      invalid:
        'export const f = (a: number[]): unknown[] =>\n  a.map((b) => {\n    if (b > 1) {\n      return b;\n    }\n  });',
      valid:
        'export const f = (a: number[]): unknown[] =>\n  a.map((b) => {\n    if (b > 1) {\n      return b;\n    }\n\n    return 1;\n  });',
    },
  ],
  curly: [
    {
      invalid: 'export function f(a: boolean): void {\n  if (a) console.log(a);\n}',
      valid: 'export function f(a: boolean): void {\n  if (a) {\n    console.log(a);\n  }\n}',
    },
  ],
  'default-param-last': [
    {
      invalid: 'export const f = (a = 1, b: number): number => a + b;',
      valid: 'export const f = (b: number, a = 1): number => a + b;',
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
  'guard-for-in': [
    {
      invalid:
        'export function f(a: Record<string, 1>): void {\n  for (const b in a) {\n    console.log(b);\n  }\n}',
      valid:
        'export function f(a: Record<string, 1>): void {\n  for (const b of Object.keys(a)) {\n    console.log(b);\n  }\n}',
    },
  ],
  'logical-assignment-operators': [
    {
      invalid: 'export function f(a: { b?: number }): void {\n  a.b = a.b ?? 1;\n}',
      valid: 'export function f(a: { b?: number }): void {\n  a.b ??= 1;\n}',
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
      invalid: `export function f(): void {\n${statements(99)}}`,
      valid: `export function f(): void {\n${statements(98)}\n// comment\n}`,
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
    {
      invalid: 'export const a = new Array(1, 2);',
      valid: 'export const a = [1, 2];',
    },
  ],
  'no-case-declarations': [
    {
      invalid:
        'export function f(a: number): void {\n  switch (a) {\n    case 1:\n      const b = 1;\n      console.log(b);\n  }\n}',
      valid:
        'export function f(a: number): void {\n  switch (a) {\n    case 1: {\n      const b = 1;\n      console.log(b);\n    }\n  }\n}',
    },
  ],
  'no-constructor-return': [
    {
      invalid: 'export class A {\n  b = 1;\n  constructor() {\n    return { b: 2 };\n  }\n}',
      valid: 'export class A {\n  b: number;\n  constructor() {\n    this.b = 2;\n  }\n}',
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
  'no-extend-native': [
    {
      invalid: 'Array.prototype.at = (): undefined => undefined;\nexport {};',
      valid: 'export const at = (): undefined => undefined;',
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
  'no-implicit-coercion': [
    {
      invalid: 'export const f = (a: string): number => +a;',
      valid: 'export const f = (a: string): number => Number(a);',
    },
  ],
  'no-lonely-if': [
    {
      invalid:
        'export function f(a: boolean, b: boolean): void {\n  if (a) {\n    console.log(a);\n  } else {\n    if (b) {\n      console.log(b);\n    }\n  }\n}',
      valid:
        'export function f(a: boolean, b: boolean): void {\n  if (a) {\n    console.log(a);\n  } else if (b) {\n    console.log(b);\n  }\n}',
    },
  ],
  'no-loop-func': [
    {
      invalid:
        'export function f(): (() => number)[] {\n  const a: (() => number)[] = [];\n  let b = 0;\n  while (b < 3) {\n    a.push(() => b);\n    b += 1;\n  }\n\n  return a;\n}',
      valid:
        'export function f(): (() => number)[] {\n  const a: (() => number)[] = [];\n  for (const b of [0, 1, 2]) {\n    a.push(() => b);\n  }\n\n  return a;\n}',
    },
  ],
  'no-nested-ternary': [
    {
      invalid: 'export const f = (a: boolean, b: boolean): number => (a ? 1 : b ? 2 : 3);',
      valid: 'export const f = (a: boolean): number => (a ? 1 : 2);',
    },
  ],
  'no-new-wrappers': [
    {
      invalid: "export const a = new String('b');",
      valid: 'export const a = String(1);',
    },
  ],
  'no-param-reassign': [
    {
      invalid: 'export function f(a: number): number {\n  a = Math.max(1, a);\n\n  return a;\n}',
      valid: 'export function f(a: number): number {\n  return Math.max(1, a);\n}',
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
    {
      invalid: 'export const a = /b   c/;',
      valid: 'export const a = /b {3}c/;',
    },
  ],
  'no-return-assign': [
    {
      invalid:
        'let a = 1;\nexport const f = (): number => (a = 2);\nexport const g = (): number => {\n  return a = 3;\n};',
      valid: 'let a = 1;\nexport const f = (): number => {\n  a = 2;\n\n  return a;\n};',
    },
  ],
  'no-self-compare': [
    {
      invalid: 'export const f = (a: number): boolean => a === a;',
      valid: 'export const f = (a: number): boolean => Number.isNaN(a);',
    },
  ],
  'no-sequences': [
    {
      invalid:
        'export function f(a: () => number): number {\n  const b = a(), c = (a(), 1), d = 2;\n  a(), a();\n\n  return b + c + d;\n}',
      valid: 'export function f(a: () => number): number {\n  a();\n\n  return a();\n}',
    },
  ],
  'no-shadow': [
    {
      invalid: 'export const a = 1;\nexport const f = (a: number): number => a;',
      valid: 'export const a = 1;\nexport const f = (b: number): number => b;',
    },
  ],
  'no-template-curly-in-string': [
    {
      invalid: "export const a = 'Hello ${name}';",
      valid: 'export const f = (name: string): string => `Hello ${name}`;',
    },
  ],
  'no-unexpected-multiline': [
    {
      invalid: 'const a = console.log\n(1);\nexport { a };',
      valid: 'const a = console.log(1);\nexport { a };',
    },
  ],
  'no-unmodified-loop-condition': [
    {
      invalid:
        'export function f(a: () => void): void {\n  let b = 1;\n  while (b < 3) {\n    a();\n  }\n  b = 2;\n}',
      valid:
        'export function f(a: () => void): void {\n  let b = 1;\n  while (b < 3) {\n    a();\n    b += 1;\n  }\n}',
    },
  ],
  'no-unneeded-ternary': [
    {
      invalid: 'export const f = (a: number): boolean => (a > 1 ? true : false);',
      valid: 'export const f = (a: number): boolean => a > 1;',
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
  'no-useless-return': [
    {
      invalid: 'export function f(): void {\n  console.log(1);\n  return;\n}',
      valid: 'export function f(): void {\n  console.log(1);\n}',
    },
  ],
  'no-var': [
    {
      invalid: 'export var a = 1;',
      valid: 'export const a = 1;',
    },
  ],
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
  'prefer-template': [
    {
      invalid: "export const f = (a: string): string => 'b ' + a;",
      valid: 'export const f = (a: string): string => `b ${a}`;',
    },
  ],
  'preserve-caught-error': [
    {
      invalid:
        'export function f(a: () => void): void {\n  try {\n    a();\n  } catch (error) {\n    throw new Error(`Failed: ${String(error)}`);\n  }\n}',
      valid:
        "export function f(a: () => void): void {\n  try {\n    a();\n  } catch (error) {\n    throw new Error('Failed', { cause: error });\n  }\n}",
    },
  ],
  radix: [
    {
      invalid: 'export const f = (a: string): number => Number.parseInt(a);',
      valid: 'export const f = (a: string): number => Number.parseInt(a, 10);',
    },
  ],
};
