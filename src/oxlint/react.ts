import type { OxlintConfig } from 'oxlint';

// React, its hooks and jsx-a11y: their correctness rules come with the plugins, the hooks rules are on.
export const react: OxlintConfig = {
  plugins: ['react', 'jsx-a11y'],
  rules: {
    'react/exhaustive-deps': 'error',
    'react/rules-of-hooks': 'error',
  },
};
