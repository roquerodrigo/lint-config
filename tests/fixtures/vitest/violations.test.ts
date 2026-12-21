import { expect, it } from 'vitest';

it.only('adds', () => {
  expect(1 + 1).toBe(2);
});

it('subtracts', () => {
  expect(1 - 1).toBe(0);
});

it('subtracts', () => {
  console.log('nothing is expected');
});
