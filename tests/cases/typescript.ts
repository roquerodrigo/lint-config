import type { RuleCases } from '../support/rule-cases.ts';

export const typescriptCases: RuleCases = {
  'typescript/adjacent-overload-signatures': [
    {
      invalid: 'export interface A {\n  b(c: 1): void;\n  d: 1;\n  b(c: 2): void;\n}',
      valid: 'export interface A {\n  b(c: 1): void;\n  b(c: 2): void;\n  d: 1;\n}',
    },
  ],
  'typescript/array-type': [
    {
      invalid: 'export type A = Array<string>;',
      valid: 'export type A = string[];',
    },
  ],
  'typescript/ban-ts-comment': [
    {
      invalid: '// @ts-expect-error\nexport const a: string = 1;',
      valid: '// @ts-expect-error the API returns a number here\nexport const a: string = 1;',
    },
    {
      invalid: '// @ts-expect-error short\nexport const a: string = 1;',
      valid: 'export const a = 1;',
    },
  ],
  'typescript/ban-tslint-comment': [
    {
      invalid: '// tslint:disable\nexport const a = 1;',
      valid: '// A comment.\nexport const a = 1;',
    },
  ],
  'typescript/class-literal-property-style': [
    {
      invalid: "export class A {\n  get b(): string {\n    return 'c';\n  }\n}",
      valid: "export class A {\n  readonly b = 'c';\n}",
    },
  ],
  'typescript/consistent-generic-constructors': [
    {
      invalid: 'export const a: Set<string> = new Set();',
      valid: 'export const a = new Set<string>();',
    },
  ],
  'typescript/consistent-indexed-object-style': [
    {
      invalid: 'export interface A {\n  [key: string]: number;\n}',
      valid: 'export type A = Record<string, number>;',
    },
  ],
  'typescript/consistent-type-assertions': [
    {
      invalid: 'export const f = (a: unknown): string => <string>a;',
      valid: 'export const f = (a: unknown): string => a as string;',
    },
  ],
  'typescript/consistent-type-definitions': [
    {
      invalid: 'export type A = { b: 1 };',
      valid: 'export interface A {\n  b: 1;\n}',
    },
  ],
  'typescript/consistent-type-exports': [
    {
      files: { 'types.ts': 'export interface A {\n  b: 1;\n}' },
      invalid:
        "import type { A } from './types';\n\nexport { A };\nexport { A as C } from './types';",
      valid: "export type { A } from './types';",
    },
  ],
  'typescript/consistent-type-imports': [
    {
      files: { 'types.ts': 'export interface A {\n  b: 1;\n}' },
      invalid: "import { A } from './types';\n\nexport const f = (a: A): number => a.b;",
      valid: "import type { A } from './types';\n\nexport const f = (a: A): number => a.b;",
    },
  ],
  'typescript/dot-notation': [
    {
      invalid: "export const f = (a: { b: 1 }): number => a['b'];",
      valid: 'export const f = (a: { b: 1 }): number => a.b;',
    },
  ],
  'typescript/explicit-function-return-type': [
    {
      invalid: 'export function f() {\n  return 1;\n}',
      valid: 'export function f(): number {\n  return 1;\n}',
    },
    {
      invalid: 'export const f = () => 1;',
      valid: 'export const a = [1].map((b) => b + 1);',
    },
  ],
  'typescript/explicit-member-accessibility': [
    {
      invalid: 'export class A {\n  public b = 1;\n}',
      valid: 'export class A {\n  b = 1;\n}',
    },
  ],
  'typescript/method-signature-style': [
    {
      invalid: 'export interface A {\n  b(c: 1): void;\n}',
      valid: 'export interface A {\n  b: (c: 1) => void;\n}',
    },
  ],
  'typescript/no-confusing-non-null-assertion': [
    {
      invalid: 'export const f = (a: null | number, b: number): boolean => a! == b;',
      valid: 'export const f = (a: null | number, b: number): boolean => a === b;',
    },
  ],
  'typescript/no-confusing-void-expression': [
    {
      invalid: 'export const f = (): void => console.log(1);',
      valid: 'export const f = (): void => {\n  console.log(1);\n};',
    },
  ],
  'typescript/no-deprecated': [
    {
      files: {
        'api.ts':
          '/** @deprecated Use b. */\nexport const a = (): number => 1;\nexport const b = (): number => 2;',
      },
      invalid: "import { a } from './api';\n\nexport const c = a();",
      valid: "import { b } from './api';\n\nexport const c = b();",
    },
  ],
  'typescript/no-dynamic-delete': [
    {
      invalid: 'export function f(a: Record<string, 1>, b: string): void {\n  delete a[b];\n}',
      valid: 'export function f(a: { b?: 1 }): void {\n  delete a.b;\n}',
    },
  ],
  'typescript/no-empty-object-type': [
    {
      invalid: 'export interface A {}',
      valid: 'export interface A {\n  b: 1;\n}',
    },
  ],
  'typescript/no-explicit-any': [
    {
      invalid: 'export type A = any;',
      valid: 'export type A = unknown;',
    },
  ],
  'typescript/no-extraneous-class': [
    {
      invalid: 'export class A {\n  static b = 1;\n}',
      valid: 'export class A {\n  b = 1;\n}',
    },
  ],
  'typescript/no-floating-promises': [
    {
      invalid: 'export function f(a: Promise<void>): void {\n  a;\n}',
      valid: 'export async function f(a: Promise<void>): Promise<void> {\n  await a;\n}',
    },
    {
      invalid:
        'const test = async (a: string): Promise<string> => Promise.resolve(a);\ntest("a");\nexport { test };',
      valid: "import { test } from 'node:test';\n\ntest('a');",
    },
  ],
  'typescript/no-generated-empty-object-type': [
    {
      invalid: 'export type A = Omit<{ b: 1 }, "b">;',
      valid: 'export type A = Omit<{ b: 1; c: 1 }, "b">;',
    },
  ],
  'typescript/no-import-type-side-effects': [
    {
      files: { 'types.ts': 'export interface A {\n  b: 1;\n}' },
      invalid: "import { type A } from './types';\n\nexport const f = (a: A): number => a.b;",
      valid: "import type { A } from './types';\n\nexport const f = (a: A): number => a.b;",
    },
  ],
  'typescript/no-inferrable-types': [
    {
      invalid: 'export const a: number = 1;',
      valid: 'export const a = 1;',
    },
  ],
  'typescript/no-invalid-void-type': [
    {
      invalid: 'export type A = string | void;',
      valid: 'export type A = string | undefined;',
    },
  ],
  'typescript/no-misused-promises': [
    {
      invalid:
        'export function f(a: number[]): void {\n  a.forEach(async () => {\n    await Promise.resolve();\n  });\n}',
      valid:
        'export async function f(a: number[]): Promise<void> {\n  await Promise.all(a.map(async () => Promise.resolve()));\n}',
    },
    {
      extension: 'tsx',
      invalid:
        'interface A {\n  done: () => void;\n}\nexport const f = (load: () => Promise<void>): A => ({ done: load });',
      valid:
        'export const f = (load: () => Promise<void>): React.JSX.Element => <button onClick={load} type="button" />;',
    },
  ],
  'typescript/no-mixed-enums': [
    {
      invalid: "export enum A {\n  B = 1,\n  C = 'c',\n}",
      valid: "export enum A {\n  B = 'b',\n  C = 'c',\n}",
    },
  ],
  'typescript/no-namespace': [
    {
      invalid: 'export namespace A {\n  export const b = 1;\n}',
      valid: 'export const b = 1;',
    },
  ],
  'typescript/no-non-null-asserted-nullish-coalescing': [
    {
      invalid: 'export const f = (a: { b: null | number }): number => a.b! ?? 1;',
      valid: 'export const f = (a: { b: null | number }): number => a.b ?? 1;',
    },
  ],
  'typescript/no-non-null-assertion': [
    {
      invalid: 'export const f = (a: null | number): number => a!;',
      valid: 'export const f = (a: null | number): number => a ?? 1;',
    },
  ],
  'typescript/no-require-imports': [
    {
      invalid: "export const a = require('node:fs');",
      valid: "export * from 'node:fs';",
    },
  ],
  'typescript/no-unnecessary-boolean-literal-compare': [
    {
      invalid: 'export const f = (a: boolean): number => (a === true ? 1 : 2);',
      valid: 'export const f = (a: boolean): number => (a ? 1 : 2);',
    },
  ],
  'typescript/no-unnecessary-condition': [
    {
      invalid: 'export const f = (a: { b: 1 }): number => (a ? 1 : 2);',
      valid: 'export const f = (a: null | { b: 1 }): number => (a ? 1 : 2);',
    },
  ],
  'typescript/no-unnecessary-template-expression': [
    {
      invalid: "export const a = `${'b'} c`;",
      valid: 'export const a = `b c`;',
    },
  ],
  'typescript/no-unnecessary-type-arguments': [
    {
      invalid: 'const f = <T = number>(a?: T): T | undefined => a;\nexport const b = f<number>();',
      valid: 'const f = <T = number>(a?: T): T | undefined => a;\nexport const b = f<string>();',
    },
  ],
  'typescript/no-unnecessary-type-assertion': [
    {
      invalid: 'export const f = (a: string): string => a as string;',
      valid: 'export const f = (a: unknown): string => a as string;',
    },
  ],
  'typescript/no-unnecessary-type-constraint': [
    {
      invalid: 'export const f = <T extends unknown>(a: T): T[] => [a];',
      valid: 'export const f = <T extends string>(a: T): T[] => [a];',
    },
  ],
  'typescript/no-unnecessary-type-conversion': [
    {
      invalid: 'export const f = (a: string): string => String(a);',
      valid: 'export const f = (a: number): string => String(a);',
    },
  ],
  'typescript/no-unnecessary-type-parameters': [
    {
      invalid: 'export const f = <T>(a: T): void => {\n  console.log(a);\n};',
      valid: 'export const f = <T>(a: T): T => a;',
    },
  ],
  'typescript/no-unsafe-argument': [
    {
      invalid: 'const f = (a: string): string => a;\nexport const g = (a: any): string => f(a);',
      valid: 'const f = (a: string): string => a;\nexport const g = (a: string): string => f(a);',
    },
  ],
  'typescript/no-unsafe-assignment': [
    {
      invalid: "export const a = JSON.parse('1');",
      valid: "export const a: unknown = JSON.parse('1');",
    },
  ],
  'typescript/no-unsafe-call': [
    {
      invalid: 'export const f = (a: any): void => {\n  a();\n};',
      valid: 'export const f = (a: () => void): void => {\n  a();\n};',
    },
  ],
  'typescript/no-unsafe-class-instance-assignment': [
    {
      invalid: 'class A {\n  b = 1;\n}\nexport const a: A = { b: 1 };',
      valid: 'class A {\n  b = 1;\n}\nexport const a: A = new A();',
    },
  ],
  'typescript/no-unsafe-enum-assignment': [
    {
      invalid: 'enum A {\n  B = 1,\n}\nexport const a: A = 1;',
      valid: 'enum A {\n  B = 1,\n}\nexport const a: A = A.B;',
    },
  ],
  'typescript/no-unsafe-enum-comparison': [
    {
      invalid: 'enum A {\n  B = 1,\n}\nexport const f = (a: A): boolean => a === 1;',
      valid: 'enum A {\n  B = 1,\n}\nexport const f = (a: A): boolean => a === A.B;',
    },
  ],
  'typescript/no-unsafe-function-type': [
    {
      invalid: 'export type A = Function;',
      valid: 'export type A = () => void;',
    },
  ],
  'typescript/no-unsafe-member-access': [
    {
      invalid: 'export const f = (a: any): void => {\n  console.log(a.b);\n};',
      valid: 'export const f = (a: { b: 1 }): void => {\n  console.log(a.b);\n};',
    },
  ],
  'typescript/no-unsafe-return': [
    {
      invalid: 'export const f = (a: any): string => a;',
      valid: 'export const f = (a: string): string => a;',
    },
  ],
  'typescript/no-unsafe-type-assertion': [
    {
      invalid: "export const f = (a: string): 'b' | 'c' => a as 'b' | 'c';",
      valid:
        "const isLetter = (a: string): a is 'b' | 'c' => a === 'b' || a === 'c';\nexport const f = (a: string): string => (isLetter(a) ? a : 'b');",
    },
    {
      invalid: 'export const f = (a: string): { b: 1 } => JSON.parse(a) as { b: 1 };',
      valid: "export const a = 'b' as string;",
    },
  ],
  'typescript/non-nullable-type-assertion-style': [
    {
      invalid: 'export const f = (a: string | undefined): string => a as string;',
      valid: 'export const f = (a: unknown): string => a as string;',
    },
  ],
  'typescript/only-throw-error': [
    {
      invalid: "export const f = (): never => {\n  throw 'a';\n};",
      valid: "export const f = (): never => {\n  throw new Error('a');\n};",
    },
  ],
  'typescript/prefer-find': [
    {
      invalid: 'export const f = (a: number[]): number | undefined => a.filter((b) => b > 1)[0];',
      valid: 'export const f = (a: number[]): number | undefined => a.find((b) => b > 1);',
    },
  ],
  'typescript/prefer-for-of': [
    {
      invalid:
        'export function f(a: number[]): void {\n  for (let i = 0; i < a.length; i++) {\n    console.log(a[i]);\n  }\n}',
      valid:
        'export function f(a: number[]): void {\n  for (const b of a) {\n    console.log(b);\n  }\n}',
    },
  ],
  'typescript/prefer-function-type': [
    {
      invalid: 'export interface A {\n  (): void;\n}',
      valid: 'export type A = () => void;',
    },
  ],
  'typescript/prefer-includes': [
    {
      invalid: 'export const f = (a: string): boolean => a.indexOf("b") !== -1;',
      valid: 'export const f = (a: string): boolean => a.includes("b");',
    },
  ],
  'typescript/prefer-literal-enum-member': [
    {
      invalid: "const b = 'b';\nexport enum A {\n  B = b,\n}",
      valid: "export enum A {\n  B = 'b',\n}",
    },
  ],
  'typescript/prefer-nullish-coalescing': [
    {
      invalid: "export const f = (a: string | undefined): string => a || 'b';",
      valid: "export const f = (a: string | undefined): string => a ?? 'b';",
    },
  ],
  'typescript/prefer-optional-chain': [
    {
      invalid: 'export const f = (a: undefined | { b: { c: 1 } }): unknown => a && a.b;',
      valid: 'export const f = (a: undefined | { b: { c: 1 } }): unknown => a?.b;',
    },
  ],
  'typescript/prefer-promise-reject-errors': [
    {
      invalid: "export const f = async (): Promise<never> => Promise.reject('a');",
      valid: "export const f = async (): Promise<never> => Promise.reject(new Error('a'));",
    },
  ],
  'typescript/prefer-readonly': [
    {
      invalid: 'export class A {\n  private b = 1;\n  c(): number {\n    return this.b;\n  }\n}',
      valid:
        'export class A {\n  private readonly b = 1;\n  c(): number {\n    return this.b;\n  }\n}',
    },
  ],
  'typescript/prefer-reduce-type-parameter': [
    {
      invalid:
        'export const f = (a: string[]): string[] => a.reduce((b, c) => [...b, c], [] as string[]);',
      valid:
        'export const f = (a: string[]): string[] => a.reduce<string[]>((b, c) => [...b, c], []);',
    },
  ],
  'typescript/prefer-regexp-exec': [
    {
      invalid: 'export const f = (a: string): unknown => a.match(/b/);',
      valid: 'export const f = (a: string): unknown => /b/.exec(a);',
    },
  ],
  'typescript/prefer-return-this-type': [
    {
      invalid: 'export class A {\n  b(): A {\n    return this;\n  }\n}',
      valid: 'export class A {\n  b(): this {\n    return this;\n  }\n}',
    },
  ],
  'typescript/prefer-string-starts-ends-with': [
    {
      invalid: "export const f = (a: string): boolean => a[0] === 'b';",
      valid: "export const f = (a: string): boolean => a.startsWith('b');",
    },
  ],
  'typescript/related-getter-setter-pairs': [
    {
      invalid:
        'export class A {\n  private b = 1;\n  get c(): number | string {\n    return this.b;\n  }\n  set c(value: number) {\n    this.b = value;\n  }\n}',
      valid:
        'export class A {\n  private b = 1;\n  get c(): number {\n    return this.b;\n  }\n  set c(value: number) {\n    this.b = value;\n  }\n}',
    },
  ],
  'typescript/require-await': [
    {
      invalid: 'export async function f(): Promise<number> {\n  return 1;\n}',
      valid:
        'export async function f(a: Promise<number>): Promise<number> {\n  return (await a) + 1;\n}',
    },
  ],
  'typescript/restrict-plus-operands': [
    {
      invalid: 'export const f = (a: number, b: string): string => a + b;',
      valid: 'export const f = (a: number, b: number): number => a + b;',
    },
    {
      invalid: 'export const f = (a: string | undefined): string => "b" + a;',
      valid: 'export const f = (a: string): string => "b" + a;',
    },
  ],
  'typescript/restrict-template-expressions': [
    {
      invalid: 'export const f = (a: undefined | string): string => `${a}`;',
      valid: 'export const f = (a: string): string => `b ${a}`;',
    },
    {
      invalid: 'export const f = (a: null): string => `${a}`;',
      valid: 'export const f = (a: number): string => `${a}`;',
    },
    {
      invalid: 'export const f = (a: boolean): string => `${a}`;',
      valid: 'export const a = `b`;',
    },
    {
      invalid: 'export const f = (a: any): string => `${a}`;',
      valid: 'export const a = `b`;',
    },
    {
      invalid: 'export const f = (a: RegExp): string => `${a}`;',
      valid: 'export const a = `b`;',
    },
    {
      invalid: 'export const f = (a: never): string => `${a}`;',
      valid: 'export const a = `b`;',
    },
  ],
  'typescript/return-await': [
    {
      invalid:
        'export async function f(a: () => Promise<1>): Promise<1> {\n  try {\n    return a();\n  } catch {\n    return 1;\n  }\n}',
      valid:
        'export async function f(a: () => Promise<1>): Promise<1> {\n  try {\n    return await a();\n  } catch {\n    return 1;\n  }\n}',
    },
  ],
  'typescript/strict-boolean-expressions': [
    {
      invalid: 'export const f = (a: number | undefined): number => (a ? 1 : 2);',
      valid: 'export const f = (a: string | undefined): number => (a ? 1 : 2);',
    },
    {
      invalid: 'export const f = (a: number): number => (a ? 1 : 2);',
      valid: 'export const f = (a: boolean | undefined): number => (a ? 1 : 2);',
    },
    {
      invalid: 'export const f = (a: any): number => (a ? 1 : 2);',
      valid: 'export const f = (a: { b: 1 } | null): number => (a ? 1 : 2);',
    },
    {
      invalid:
        'enum A {\n  B = 0,\n  C = 1,\n}\nexport const f = (a: A | undefined): number => (a ? 1 : 2);',
      valid: 'export const f = (a: string): number => (a ? 1 : 2);',
    },
  ],
  'typescript/switch-exhaustiveness-check': [
    {
      invalid:
        "export function f(a: 'b' | 'c'): void {\n  switch (a) {\n    case 'b':\n      console.log(a);\n  }\n}",
      valid:
        "export function f(a: 'b' | 'c'): void {\n  switch (a) {\n    case 'b':\n    case 'c':\n      console.log(a);\n  }\n}",
    },
  ],
  'typescript/unified-signatures': [
    {
      invalid:
        'export declare function f(a: number): void;\nexport declare function f(a: string): void;',
      valid: 'export declare function f(a: number | string): void;',
    },
  ],
  'typescript/use-unknown-in-catch-callback-variable': [
    {
      invalid:
        'export const f = async (a: Promise<void>): Promise<void> => a.catch((error) => {\n  console.log(error);\n});',
      valid:
        'export const f = async (a: Promise<void>): Promise<void> => a.catch((error: unknown) => {\n  console.log(error);\n});',
    },
  ],
};
