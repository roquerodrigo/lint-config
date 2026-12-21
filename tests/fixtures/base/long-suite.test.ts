import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

interface Printer {
  name: string;
  print: () => void;
}

const printer = { name: 'fake' } as unknown as Printer;

describe('a long suite', () => {
  it('takes a partial fake', () => {
    assert.equal(printer.name, 'fake');
  });

  it('case 1', () => {
    assert.equal(Math.abs(-1), 1);
  });

  it('case 2', () => {
    assert.equal(Math.abs(-2), 2);
  });

  it('case 3', () => {
    assert.equal(Math.abs(-3), 3);
  });

  it('case 4', () => {
    assert.equal(Math.abs(-4), 4);
  });

  it('case 5', () => {
    assert.equal(Math.abs(-5), 5);
  });

  it('case 6', () => {
    assert.equal(Math.abs(-6), 6);
  });

  it('case 7', () => {
    assert.equal(Math.abs(-7), 7);
  });

  it('case 8', () => {
    assert.equal(Math.abs(-8), 8);
  });

  it('case 9', () => {
    assert.equal(Math.abs(-9), 9);
  });

  it('case 10', () => {
    assert.equal(Math.abs(-10), 10);
  });

  it('case 11', () => {
    assert.equal(Math.abs(-11), 11);
  });

  it('case 12', () => {
    assert.equal(Math.abs(-12), 12);
  });

  it('case 13', () => {
    assert.equal(Math.abs(-13), 13);
  });

  it('case 14', () => {
    assert.equal(Math.abs(-14), 14);
  });

  it('case 15', () => {
    assert.equal(Math.abs(-15), 15);
  });

  it('case 16', () => {
    assert.equal(Math.abs(-16), 16);
  });

  it('case 17', () => {
    assert.equal(Math.abs(-17), 17);
  });

  it('case 18', () => {
    assert.equal(Math.abs(-18), 18);
  });

  it('case 19', () => {
    assert.equal(Math.abs(-19), 19);
  });

  it('case 20', () => {
    assert.equal(Math.abs(-20), 20);
  });

  it('case 21', () => {
    assert.equal(Math.abs(-21), 21);
  });

  it('case 22', () => {
    assert.equal(Math.abs(-22), 22);
  });

  it('case 23', () => {
    assert.equal(Math.abs(-23), 23);
  });

  it('case 24', () => {
    assert.equal(Math.abs(-24), 24);
  });

  it('case 25', () => {
    assert.equal(Math.abs(-25), 25);
  });

  it('case 26', () => {
    assert.equal(Math.abs(-26), 26);
  });

  it('case 27', () => {
    assert.equal(Math.abs(-27), 27);
  });

  it('case 28', () => {
    assert.equal(Math.abs(-28), 28);
  });

  it('case 29', () => {
    assert.equal(Math.abs(-29), 29);
  });

  it('case 30', () => {
    assert.equal(Math.abs(-30), 30);
  });
});
