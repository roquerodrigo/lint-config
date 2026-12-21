declare module 'vitest' {
  interface Matchers {
    toBe: (expected: unknown) => void;
    toHaveBeenCalled: () => void;
  }

  interface TestFunction {
    (title: string, body: () => void): void;
    only: (title: string, body: () => void) => void;
  }

  export function expect(value: unknown): Matchers;
  export const it: TestFunction;
  export const vi: { fn: () => () => void };
}
