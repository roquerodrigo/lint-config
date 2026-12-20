import type { OxlintConfig } from 'oxlint';

// Every Next.js rule oxlint implements sits in the correctness category, so the plugin brings them all.
export const nextjs: OxlintConfig = {
  plugins: ['nextjs'],
};
