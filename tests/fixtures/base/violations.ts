export class Counter {
  public total = 0;

  increase(by: number) {
    this.total += by;
  }
}

async function load(): Promise<number> {
  return 1;
}

export function describeCount(count: number | undefined, settings: object): string {
  load();
  if (count) return 'many';
  // oxlint-disable-next-line no-var
  const options = { zeta: 1, alpha: 2 };
  const label = `${settings}`;
  return label + String(options.zeta);
}
