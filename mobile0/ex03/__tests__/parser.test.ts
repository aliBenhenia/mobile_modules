import { evaluateExpression } from '../src/logic/parser';
import { CalcError, tokenize } from '../src/logic/tokenizer';

describe('tokenize', () => {
  it('splits numbers and operators', () => {
    expect(tokenize('12.5+3x4')).toEqual([
      { type: 'number', value: 12.5 },
      { type: 'operator', value: '+' },
      { type: 'number', value: 3 },
      { type: 'operator', value: 'x' },
      { type: 'number', value: 4 },
    ]);
  });

  it('reads exponent notation as one number', () => {
    expect(tokenize('1.5e+20-2e-3')).toEqual([
      { type: 'number', value: 1.5e20 },
      { type: 'operator', value: '-' },
      { type: 'number', value: 2e-3 },
    ]);
  });

  it('accepts a trailing decimal point', () => {
    expect(tokenize('5.')).toEqual([{ type: 'number', value: 5 }]);
  });

  it.each(['1.2.3', '.', '2e', '5a', '3 + 4'])('rejects malformed input %p', (source) => {
    expect(() => tokenize(source)).toThrow(CalcError);
  });
});

describe('evaluateExpression', () => {
  it.each([
    ['1+2', 3],
    ['2+3x4', 14],
    ['2x3+4', 10],
    ['10-4-3', 3],
    ['100/10/5', 2],
    ['8/2x4', 16],
    ['2+3x4-6/2', 11],
    ['-5+3', -2],
    ['5x-3', -15],
    ['-6/-2', 3],
    ['1.5x2', 3],
    ['.5+.25', 0.75],
    ['5.+1', 6],
    ['-5x-2-3', 7],
    ['0-0', 0],
    ['1.5e+20x2', 3e20],
  ])('%s = %p', (source, expected) => {
    expect(evaluateExpression(source)).toBeCloseTo(expected, 10);
  });

  it.each(['5/0', '1+2/0', '0/0', '3/-0'])('throws on division by zero: %s', (source) => {
    expect(() => evaluateExpression(source)).toThrow(CalcError);
  });

  it.each(['', '+', '5+', 'x5', '5xx3', '5+/3'])('throws on incomplete or invalid %p', (source) => {
    expect(() => evaluateExpression(source)).toThrow(CalcError);
  });
});
