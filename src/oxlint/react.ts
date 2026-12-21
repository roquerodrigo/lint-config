import type { OxlintConfig } from 'oxlint';

// The plugins bring the correctness rules of React, its hooks and jsx-a11y.
export const react: OxlintConfig = {
  plugins: ['react', 'jsx-a11y'],
  rules: {
    'jsx-a11y/anchor-ambiguous-text': 'error',
    'react/button-has-type': 'error',
    'react/checked-requires-onchange-or-readonly': 'error',
    'react/iframe-missing-sandbox': 'error',
    'react/jsx-boolean-value': 'error',
    'react/jsx-curly-brace-presence': 'error',
    'react/jsx-no-comment-textnodes': 'error',
    'react/jsx-no-constructed-context-values': 'error',
    'react/jsx-no-script-url': 'error',
    'react/jsx-no-target-blank': 'error',
    'react/jsx-no-useless-fragment': 'error',
    'react/no-danger': 'error',
    'react/no-deriving-state-in-effects': 'error',
    'react/no-object-type-as-default-prop': 'error',
    'react/no-unstable-nested-components': 'error',
    'react/rules-of-hooks': 'error',
    'react/self-closing-comp': 'error',
  },
};
