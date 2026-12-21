import type { OxlintConfig } from 'oxlint';

// Dependency injection reads the constructor types at runtime, so an import that looks like a type must
// stay a value, and modules are empty classes that only carry their decorator.
export const nestjs: OxlintConfig = {
  rules: {
    'typescript/consistent-type-imports': 'off',
    'typescript/no-extraneous-class': ['error', { allowWithDecorator: true }],
  },
};
