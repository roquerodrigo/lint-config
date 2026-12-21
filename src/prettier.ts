import type { Config } from 'prettier';

const prettierConfig: Config = {
  objectWrap: 'preserve',
  printWidth: 100,
  singleAttributePerLine: true,
  singleQuote: true,
  trailingComma: 'all',
};

export default prettierConfig;
