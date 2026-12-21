import { test } from 'node:test';

interface Options {
  alpha: number;
  zeta: number;
}

export function totalOf(options: Options): string {
  const total = options.alpha + options.zeta;

  return `${total} items`;
}

test('a test call needs no void', () => {
  totalOf({
    alpha: 1,
    zeta: 2,
  });
});
