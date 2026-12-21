import type { OxlintConfig } from 'oxlint';

// The plugins bring the correctness rules of React, its hooks and jsx-a11y.
export const react: OxlintConfig = {
  plugins: ['react', 'jsx-a11y'],
  rules: {
    'react/rules-of-hooks': 'error',
  },
};
