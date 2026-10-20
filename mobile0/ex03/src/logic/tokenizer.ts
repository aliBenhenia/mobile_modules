export type Operator = '+' | '-' | 'x' | '/';

export type Token =
  | { type: 'number'; value: number }
  | { type: 'operator'; value: Operator };

export class CalcError extends Error {}

const OPERATORS: readonly string[] = ['+', '-', 'x', '/'];

export const isOperator = (char: string | undefined): char is Operator =>
  char !== undefined && OPERATORS.includes(char);

const isDigit = (char: string | undefined): boolean =>
  char !== undefined && char >= '0' && char <= '9';

function readNumber(source: string, start: number): { value: number; end: number } {
  let index = start;
  while (isDigit(source[index]) || source[index] === '.') index += 1;
  if (source[index] === 'e') {
    index += 1;
    if (source[index] === '+' || source[index] === '-') index += 1;
    if (!isDigit(source[index])) throw new CalcError('Malformed exponent');
    while (isDigit(source[index])) index += 1;
  }
  const text = source.slice(start, index);
  if (!/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(text)) {
    throw new CalcError(`Malformed number: ${text}`);
  }
  return { value: Number(text), end: index };
}

export function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  while (index < source.length) {
    const char = source[index];
    if (isOperator(char)) {
      tokens.push({ type: 'operator', value: char });
      index += 1;
    } else if (isDigit(char) || char === '.') {
      const { value, end } = readNumber(source, index);
      tokens.push({ type: 'number', value });
      index = end;
    } else {
      throw new CalcError(`Unexpected character: ${char}`);
    }
  }
  return tokens;
}
