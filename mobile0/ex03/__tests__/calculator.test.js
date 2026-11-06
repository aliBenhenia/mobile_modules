import { evaluate, INITIAL_STATE, MAX_LENGTH, pressKey } from '../calculator';

const run = (keys, from = INITIAL_STATE) => keys.split(' ').reduce(pressKey, from);
const expr = (keys) => run(keys).expression;
const result = (keys) => run(keys).result;

it.each([
  ['5', '5'], ['1 2 3', '123'], ['0 0', '0'], ['5 + 0 7', '5+7'], ['- 0 4', '-4'],
  ['00', '0'], ['5 00', '500'], ['5 + 0 00', '5+0'], ['5 + 00', '5+0'],
  ['.', '0.'], ['1 . 5 .', '1.5'], ['2 + .', '2+0.'], ['3 x - .', '3x-0.'],
  ['5 + x', '5x'], ['5 x - 3', '5x-3'], ['5 x - -', '5x-'], ['5 x - +', '5+'],
  ['-', '-'], ['- x', '-'], ['+', '0+'], ['5 . +', '5+'],
  ['1 2 3 C', '12'], ['7 C', '0'], ['5 + C', '5'],
  ['2 + 3 = x', '5x'], ['2 - 5 = x', '-3x'], ['2 + 3 = .', '0.'], ['2 + 3 = C', '2+'], ['5 / 0 = +', '0+'],
])('typing %s shows %s', (keys, expected) => expect(expr(keys)).toBe(expected));

it.each([
  ['2 + 3 x 4 =', '14'], ['1 0 - 4 - 3 =', '3'], ['8 / 2 x 4 =', '16'], ['- 5 + 3 =', '-2'],
  ['5 x - 3 =', '-15'], ['. 1 + . 2 =', '0.3'], ['1 / 3 =', '0.333333333333'], ['5 + =', '5'],
  ['- =', '0'], ['=', '0'], ['5 / 0 =', 'Error'], ['2 + 3 = x 4 =', '20'],
  ['9 9 9 9 9 9 9 9 x 9 9 9 9 9 9 9 9 x 9 9 9 9 =', '9.9989998e+19'],
])('%s gives %s', (keys, expected) => expect(result(keys)).toBe(expected));

it('AC resets everything', () => expect(run('1 + 2 = AC')).toEqual(INITIAL_STATE));
it('starts over when a digit follows =', () =>
  expect(run('2 + 3 = 9')).toEqual({ expression: '9', result: '0', justEvaluated: false }));
it('caps the expression length', () =>
  expect(expr(Array(60).fill('1').join(' '))).toBe('1'.repeat(MAX_LENGTH)));
it.each(['5xx3', '1.2.3', 'abc', '+', '()'])('evaluate never throws for %p', (s) =>
  expect(() => evaluate(s)).not.toThrow());
