import { isOperator, type Operator } from './tokenizer';

export const MAX_EXPRESSION_LENGTH = 40;

const isExponentSign = (expression: string, index: number): boolean =>
  (expression[index] === '+' || expression[index] === '-') && expression[index - 1] === 'e';

export function lastNumber(expression: string): string {
  for (let index = expression.length - 1; index >= 0; index -= 1) {
    if (isOperator(expression[index]) && !isExponentSign(expression, index)) {
      return expression.slice(index + 1);
    }
  }
  return expression;
}

const hasRoom = (expression: string, extra: number): boolean =>
  expression.length + extra <= MAX_EXPRESSION_LENGTH;

const replaceLastNumber = (expression: string, replacement: string): string =>
  expression.slice(0, expression.length - lastNumber(expression).length) + replacement;

export function appendDigit(expression: string, digit: string): string {
  if (expression === '0') return digit;
  if (lastNumber(expression) === '0') return replaceLastNumber(expression, digit);
  return hasRoom(expression, 1) ? expression + digit : expression;
}

export function appendDoubleZero(expression: string): string {
  const current = lastNumber(expression);
  if (current === '0') return expression;
  if (current === '') return hasRoom(expression, 1) ? `${expression}0` : expression;
  return hasRoom(expression, 2) ? `${expression}00` : expression;
}

export function appendDecimal(expression: string): string {
  const current = lastNumber(expression);
  if (current.includes('.') || current.includes('e')) return expression;
  if (current === '') return hasRoom(expression, 2) ? `${expression}0.` : expression;
  return hasRoom(expression, 1) ? `${expression}.` : expression;
}

const allowsUnaryMinus = (char: string | undefined): boolean => char === 'x' || char === '/';

export function appendOperator(expression: string, operator: Operator): string {
  if (expression === '0' && operator === '-') return '-';
  if (expression === '-') return expression;

  const last = expression[expression.length - 1];
  const beforeLast = expression[expression.length - 2];

  if (last === '.') return expression.slice(0, -1) + operator;

  if (isOperator(last)) {
    if (last === '-' && allowsUnaryMinus(beforeLast)) {
      return operator === '-' ? expression : expression.slice(0, -2) + operator;
    }
    if (operator === '-' && allowsUnaryMinus(last)) {
      return hasRoom(expression, 1) ? expression + operator : expression;
    }
    return expression.slice(0, -1) + operator;
  }

  return hasRoom(expression, 1) ? expression + operator : expression;
}

export function deleteLast(expression: string): string {
  const shortened = expression.slice(0, -1).replace(/e[+-]?$/, '');
  return shortened === '' ? '0' : shortened;
}

export function stripTrailingOperators(expression: string): string {
  let end = expression.length;
  while (end > 0 && isOperator(expression[end - 1])) {
    end -= 1;
  }
  return expression.slice(0, end);
}
