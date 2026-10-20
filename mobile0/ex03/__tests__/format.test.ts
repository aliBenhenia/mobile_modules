import { ERROR_TEXT, formatNumber } from '../src/logic/format';

describe('formatNumber', () => {
  it.each([
    [0.1 + 0.2, '0.3'],
    [1.1 * 3, '3.3'],
    [0.1 * 3, '0.3'],
    [1 / 3, '0.333333333333'],
    [2 / 3, '0.666666666667'],
    [42, '42'],
    [-7, '-7'],
    [2.5, '2.5'],
    [123456789012345, '123456789012345'],
    [-0, '0'],
    [0, '0'],
  ])('formats %p as %p', (value, expected) => {
    expect(formatNumber(value)).toBe(expected);
  });

  it('uses exponential notation for very large numbers', () => {
    expect(formatNumber(1e20)).toBe('1e+20');
    expect(formatNumber(1.5e20)).toBe('1.5e+20');
    expect(formatNumber(-2.25e18)).toBe('-2.25e+18');
    expect(formatNumber(123456789012345678)).toBe('1.23456789e+17');
  });

  it('uses exponential notation for very small numbers', () => {
    expect(formatNumber(1e-12)).toBe('1e-12');
    expect(formatNumber(-3.5e-10)).toBe('-3.5e-10');
  });

  it.each([Infinity, -Infinity, NaN])('turns %p into Error', (value) => {
    expect(formatNumber(value)).toBe(ERROR_TEXT);
  });
});
