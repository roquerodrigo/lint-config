import { expect, it, vi } from 'vitest';

class Printer {
  private readonly name = 'printer';

  print(): string {
    return this.name;
  }
}

it('prints', () => {
  const printer = new Printer();
  const listener = vi.fn();
  listener();
  printer.print();

  expect(printer.print).toHaveBeenCalled();
  expect(listener).toHaveBeenCalled();
});
