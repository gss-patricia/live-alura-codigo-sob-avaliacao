import { describe, it, expect } from 'vitest';
import { toCents, fromCents, sumCents } from '../src/lib/money';

describe('toCents', () => {
  it('converts reais to cents correctly', () => {
    expect(toCents(10.5)).toBe(1050);
    expect(toCents(0.01)).toBe(1);
    expect(toCents(1000)).toBe(100000);
  });

  it('avoids float rounding issues', () => {
    // 0.1 + 0.2 em float = 0.30000000000000004
    // Em centavos: toCents(0.1) + toCents(0.2) = 10 + 20 = 30
    const a = toCents(0.1);
    const b = toCents(0.2);
    expect(a + b).toBe(30);
    expect(a + b).not.toBe(30.000000000000004);
  });
});

describe('fromCents', () => {
  it('formats cents as BRL currency', () => {
    expect(fromCents(1050)).toMatch('10,50');
    expect(fromCents(0)).toMatch('0,00');
    expect(fromCents(100000)).toMatch('1.000,00');
  });

  it('includes BRL symbol', () => {
    expect(fromCents(2590)).toMatch('R$');
  });
});

describe('sumCents', () => {
  it('sums array of cent values', () => {
    expect(sumCents([1000, 500, 250])).toBe(1750);
    expect(sumCents([])).toBe(0);
    expect(sumCents([10, 20])).toBe(30);
  });
});
