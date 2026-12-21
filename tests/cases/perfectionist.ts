import type { RuleCases } from '../support/rule-cases.ts';

const modules = {
  'a.ts': 'export const a = 1;\nexport const b = 2;',
  'b.ts': 'export const c = 3;',
};

export const perfectionistCases: RuleCases = {
  'perfectionist/sort-array-includes': [
    {
      invalid: "export const f = (a: string): boolean => ['c', 'b'].includes(a);",
      valid: "export const f = (a: string): boolean => ['b', 'c'].includes(a);",
    },
  ],
  'perfectionist/sort-classes': [
    {
      invalid: 'export class A {\n  c = 1;\n  b = 2;\n}',
      valid: 'export class A {\n  b = 2;\n  c = 1;\n}',
    },
  ],
  'perfectionist/sort-decorators': [
    {
      invalid:
        'declare const b: ClassDecorator;\ndeclare const c: ClassDecorator;\n@c\n@b\nexport class A {}',
      valid:
        'declare const b: ClassDecorator;\ndeclare const c: ClassDecorator;\n@b\n@c\nexport class A {}',
    },
  ],
  'perfectionist/sort-enums': [
    {
      invalid: "export enum A {\n  C = 'c',\n  B = 'b',\n}",
      valid: "export enum A {\n  B = 'b',\n  C = 'c',\n}",
    },
  ],
  'perfectionist/sort-export-attributes': [
    {
      files: { 'data.json': '{}' },
      invalid: "export { default } from './data.json' with { type: 'json', mode: 'strict' };",
      valid: "export { default } from './data.json' with { mode: 'strict', type: 'json' };",
    },
  ],
  'perfectionist/sort-exports': [
    {
      files: modules,
      invalid: "export * from './b';\nexport * from './a';",
      valid: "export * from './a';\nexport * from './b';",
    },
  ],
  'perfectionist/sort-heritage-clauses': [
    {
      invalid:
        'interface B { b: 1 }\ninterface C { c: 1 }\nexport interface A extends C, B { a: 1 }',
      valid: 'interface B { b: 1 }\ninterface C { c: 1 }\nexport interface A extends B, C { a: 1 }',
    },
  ],
  'perfectionist/sort-import-attributes': [
    {
      files: { 'data.json': '{}' },
      invalid:
        "import data from './data.json' with { type: 'json', mode: 'strict' };\nexport { data };",
      valid:
        "import data from './data.json' with { mode: 'strict', type: 'json' };\nexport { data };",
    },
  ],
  'perfectionist/sort-imports': [
    {
      files: modules,
      invalid: "import { c } from './b';\nimport { a } from './a';\n\nexport const d = a + c;",
      valid: "import { a } from './a';\nimport { c } from './b';\n\nexport const d = a + c;",
    },
  ],
  'perfectionist/sort-interfaces': [
    {
      invalid: 'export interface A {\n  c: 1;\n  b: 1;\n}',
      valid: 'export interface A {\n  b: 1;\n  c: 1;\n}',
    },
    {
      invalid: 'export interface A {\n  y: 1;\n\n  c: 1;\n  b: 1;\n}',
      valid: 'export interface A {\n  x: 1;\n  y: 1;\n\n  b: 1;\n  c: 1;\n}',
    },
  ],
  'perfectionist/sort-intersection-types': [
    {
      invalid: 'interface B { b: 1 }\ninterface C { c: 1 }\nexport type A = C & B;',
      valid: 'interface B { b: 1 }\ninterface C { c: 1 }\nexport type A = B & C;',
    },
  ],
  'perfectionist/sort-jsx-props': [
    {
      extension: 'tsx',
      invalid: 'export const a = <img src="b" alt="c" />;',
      valid: 'export const a = <img alt="c" src="b" />;',
    },
  ],
  'perfectionist/sort-maps': [
    {
      invalid: "export const a = new Map([['c', 1], ['b', 2]]);",
      valid: "export const a = new Map([['b', 2], ['c', 1]]);",
    },
  ],
  'perfectionist/sort-modules': [
    {
      invalid:
        'export function b(): void {\n  a();\n}\nexport function a(): void {\n  console.log(1);\n}',
      valid:
        'export function a(): void {\n  console.log(1);\n}\nexport function b(): void {\n  a();\n}',
    },
  ],
  'perfectionist/sort-named-exports': [
    {
      invalid: 'const b = 1;\nconst c = 2;\nexport { c, b };',
      valid: 'const b = 1;\nconst c = 2;\nexport { b, c };',
    },
  ],
  'perfectionist/sort-named-imports': [
    {
      files: modules,
      invalid: "import { b, a } from './a';\n\nexport const c = a + b;",
      valid: "import { a, b } from './a';\n\nexport const c = a + b;",
    },
  ],
  'perfectionist/sort-object-types': [
    {
      invalid: 'export type A = { c: 1; b: 1 };',
      valid: 'export type A = { b: 1; c: 1 };',
    },
    {
      invalid: 'export type A = {\n  y: 1;\n\n  c: 1;\n  b: 1;\n};',
      valid: 'export type A = {\n  x: 1;\n  y: 1;\n\n  b: 1;\n  c: 1;\n};',
    },
  ],
  'perfectionist/sort-objects': [
    {
      invalid: 'export const a = { c: 1, b: 2 };',
      valid: 'export const a = { b: 2, c: 1 };',
    },
    {
      invalid: 'export const a = {\n  y: 1,\n\n  c: 1,\n  b: 1,\n};',
      valid: 'export const a = {\n  x: 1,\n  y: 1,\n\n  b: 1,\n  c: 1,\n};',
    },
  ],
  'perfectionist/sort-sets': [
    {
      invalid: "export const a = new Set(['c', 'b']);",
      valid: "export const a = new Set(['b', 'c']);",
    },
  ],
  'perfectionist/sort-switch-case': [
    {
      invalid:
        "export function f(a: string): number {\n  switch (a) {\n    case 'c':\n      return 1;\n    case 'b':\n      return 2;\n    default:\n      return 3;\n  }\n}",
      valid:
        "export function f(a: string): number {\n  switch (a) {\n    case 'b':\n      return 2;\n    case 'c':\n      return 1;\n    default:\n      return 3;\n  }\n}",
    },
  ],
  'perfectionist/sort-union-types': [
    {
      invalid: "export type A = 'c' | 'b';",
      valid: "export type A = 'b' | 'c';",
    },
  ],
  'perfectionist/sort-variable-declarations': [
    {
      invalid: 'export const c = 1, b = 2;',
      valid: 'export const b = 2, c = 1;',
    },
  ],
};
