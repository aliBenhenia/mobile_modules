import { type CalcState, evaluate, INITIAL_STATE, pressKey } from '../src/logic/calculator';
import { MAX_EXPRESSION_LENGTH } from '../src/logic/input';

const run = (keys: string[], from: CalcState = INITIAL_STATE): CalcState =>
  keys.reduce(pressKey, from);

const expr = (keys: string[]) => run(keys).expression;
const result = (keys: string[]) => run(keys).result;
const split = (sequence: string) => sequence.split(' ');

describe('digit entry', () => {
  it('replaces the leading zero', () => expect(expr(['5'])).toBe('5'));
  it('appends digits', () => expect(expr(split('1 2 3'))).toBe('123'));
  it('keeps a lone 0 when pressing 0', () => expect(expr(['0', '0'])).toBe('0'));
  it('replaces a zero operand after an operator', () => expect(expr(split('5 + 0 7'))).toBe('5+7'));
  it('replaces a zero after unary minus', () => expect(expr(split('- 0 4'))).toBe('-4'));
});

describe('00 key', () => {
  it('does nothing on the initial 0', () => expect(expr(['00'])).toBe('0'));
  it('appends two zeros to a number', () => expect(expr(['5', '00'])).toBe('500'));
  it('does not stack zeros on a lone 0 operand', () => expect(expr(split('5 + 0 00'))).toBe('5+0'));
  it('adds a single 0 after an operator', () => expect(expr(split('5 + 00'))).toBe('5+0'));
  it('works after a decimal point', () => expect(expr(split('1 . 00'))).toBe('1.00'));
});

describe('decimal point', () => {
  it('turns the initial 0 into 0.', () => expect(expr(['.'])).toBe('0.'));
  it('allows only one per number', () => expect(expr(split('1 . 5 .'))).toBe('1.5'));
  it('starts a new number with 0.', () => expect(expr(split('2 + .'))).toBe('2+0.'));
  it('allows a decimal in each operand', () => expect(expr(split('1 . 5 + 2 . 5'))).toBe('1.5+2.5'));
  it('works after unary minus', () => expect(expr(split('3 x - .'))).toBe('3x-0.'));
});

describe('operators', () => {
  it('appends an operator', () => expect(expr(['5', '+'])).toBe('5+'));
  it('replaces a trailing operator', () => expect(expr(split('5 + x'))).toBe('5x'));
  it('replaces + with -', () => expect(expr(split('5 + -'))).toBe('5-'));
  it('allows unary minus after x', () => expect(expr(split('5 x - 3'))).toBe('5x-3'));
  it('allows unary minus after /', () => expect(expr(split('5 / - 3'))).toBe('5/-3'));
  it('does not double the unary minus', () => expect(expr(split('5 x - -'))).toBe('5x-'));
  it('replaces "x-" with a new operator', () => expect(expr(split('5 x - +'))).toBe('5+'));
  it('starts a negative number from 0', () => expect(expr(['-'])).toBe('-'));
  it('ignores other operators after a lone minus', () => expect(expr(split('- x'))).toBe('-'));
  it('allows 0+ at the start', () => expect(expr(['+'])).toBe('0+'));
  it('drops a dangling decimal point', () => expect(expr(split('5 . +'))).toBe('5+'));
  it('keeps 0 when a dangling point follows 0', () => expect(expr(split('. -'))).toBe('0-'));
});

describe('C and AC', () => {
  it('C deletes the last character', () => expect(expr(split('1 2 3 C'))).toBe('12'));
  it('C on a single character resets to 0', () => expect(expr(['7', 'C'])).toBe('0'));
  it('C on 0 stays 0', () => expect(expr(['C'])).toBe('0'));
  it('C removes an operator', () => expect(expr(split('5 + C'))).toBe('5'));
  it('C removes a dangling exponent marker', () => {
    const state = { expression: '1.5e+2', result: '0', justEvaluated: false };
    expect(run(['C'], state).expression).toBe('1.5');
  });
  it('AC resets expression and result', () => {
    expect(run(split('1 + 2 = AC'))).toEqual(INITIAL_STATE);
  });
});

describe('equals', () => {
  it.each([
    ['2 + 3 x 4 =', '14'],
    ['2 x 3 + 4 =', '10'],
    ['1 0 - 4 - 3 =', '3'],
    ['8 / 2 x 4 =', '16'],
    ['- 5 + 3 =', '-2'],
    ['5 x - 3 =', '-15'],
    ['. 1 + . 2 =', '0.3'],
    ['1 / 3 =', '0.333333333333'],
    ['5 . + 1 =', '6'],
    ['9 9 9 9 9 9 9 9 x 9 9 9 9 9 9 9 9 x 9 9 9 9 =', '9.9989998e+19'],
  ])('%s -> %s', (sequence, expected) => {
    expect(result(split(sequence))).toBe(expected);
  });

  it('keeps the expression after evaluating', () => expect(expr(split('2 + 2 ='))).toBe('2+2'));
  it('ignores a trailing operator', () => expect(result(split('5 + ='))).toBe('5'));
  it('ignores a trailing unary minus', () => expect(result(split('5 x - ='))).toBe('5'));
  it('returns 0 for a lone minus', () => expect(result(split('- ='))).toBe('0'));
  it('returns 0 for the initial state', () => expect(result(['='])).toBe('0'));
  it('is stable when pressed twice', () => expect(result(split('2 x 3 = ='))).toBe('6'));
});

describe('division by zero', () => {
  it('shows Error', () => expect(result(split('5 / 0 ='))).toBe('Error'));
  it('shows Error inside a longer expression', () => expect(result(split('1 + 4 / 0 x 2 ='))).toBe('Error'));
  it('recovers when a digit is typed next', () => {
    expect(run(split('5 / 0 = 7'))).toEqual({ expression: '7', result: '0', justEvaluated: false });
  });
  it('starts from 0 when an operator is typed next', () => {
    expect(run(split('5 / 0 = +')).expression).toBe('0+');
  });
});

describe('chaining after =', () => {
  it('continues from the result with an operator', () => {
    expect(expr(split('2 + 3 = x'))).toBe('5x');
    expect(result(split('2 + 3 = x 4 ='))).toBe('20');
  });
  it('continues from a negative result', () => expect(expr(split('2 - 5 = x'))).toBe('-3x'));
  it('continues from a decimal result', () => expect(result(split('. 1 + . 2 = + 1 ='))).toBe('1.3'));
  it('continues from an exponential result', () => {
    const big = run(split('9 9 9 9 9 9 9 9 x 9 9 9 9 9 9 9 9 x 9 9 9 9 ='));
    expect(run(split('x 2 ='), big).result).toBe('1.99979996e+20');
  });
  it('starts a new expression when a digit follows =', () => {
    expect(run(split('2 + 3 = 9'))).toEqual({ expression: '9', result: '0', justEvaluated: false });
  });
  it('starts "0." when a decimal point follows =', () => expect(expr(split('2 + 3 = .'))).toBe('0.'));
  it('lets C edit the evaluated expression', () => expect(expr(split('2 + 3 = C'))).toBe('2+'));
});

describe('length cap', () => {
  it(`never grows past ${MAX_EXPRESSION_LENGTH} characters`, () => {
    const keys = Array.from({ length: 100 }, (_, i) => (i % 3 === 2 ? '+' : String((i % 9) + 1)));
    const state = run([...keys, '00', '.', '5']);
    expect(state.expression.length).toBeLessThanOrEqual(MAX_EXPRESSION_LENGTH);
  });
  it('still evaluates a capped expression', () => {
    const state = run(Array.from({ length: 60 }, () => '1'));
    expect(state.expression).toBe('1'.repeat(MAX_EXPRESSION_LENGTH));
    expect(run(['='], state).result).toBe('1.111111111e+39');
  });
});

describe('robustness', () => {
  it('ignores unknown keys', () => expect(pressKey(INITIAL_STATE, '%')).toEqual(INITIAL_STATE));
  it.each(['5xx3', '1.2.3', 'abc', '+', '()'])('evaluate never throws for %p', (source) => {
    expect(() => evaluate(source)).not.toThrow();
  });
  it('survives random key mashing', () => {
    const labels = split('7 8 9 C AC 4 5 6 + - 1 2 3 x / 0 . 00 =');
    let state = INITIAL_STATE;
    for (let i = 0; i < 5000; i += 1) {
      state = pressKey(state, labels[(i * 7919 + (i >> 3)) % labels.length]);
      expect(state.expression.length).toBeLessThanOrEqual(MAX_EXPRESSION_LENGTH);
      expect(state.expression.length).toBeGreaterThan(0);
    }
  });
});
