import { ERROR_TEXT, formatNumber } from './format';
import {
  appendDecimal,
  appendDigit,
  appendDoubleZero,
  appendOperator,
  deleteLast,
  stripTrailingOperators,
} from './input';
import { evaluateExpression } from './parser';
import { isOperator } from './tokenizer';

export interface CalcState {
  expression: string;
  result: string;
  justEvaluated: boolean;
}

export const INITIAL_STATE: CalcState = { expression: '0', result: '0', justEvaluated: false };

export function evaluate(expression: string): string {
  const source = stripTrailingOperators(expression);
  if (source === '') return '0';
  try {
    return formatNumber(evaluateExpression(source));
  } catch {
    return ERROR_TEXT;
  }
}

const isDigitKey = (label: string): boolean => /^[0-9]$/.test(label);

function startFresh(state: CalcState, label: string): CalcState {
  if (isOperator(label) && state.result !== ERROR_TEXT) {
    return { ...state, expression: appendOperator(state.result, label), justEvaluated: false };
  }
  return pressKey({ ...INITIAL_STATE }, label);
}

export function pressKey(state: CalcState, label: string): CalcState {
  if (label === 'AC') return { ...INITIAL_STATE };
  if (label === '=') {
    return { ...state, result: evaluate(state.expression), justEvaluated: true };
  }
  if (label === 'C') {
    return { ...state, expression: deleteLast(state.expression), justEvaluated: false };
  }
  if (state.justEvaluated) return startFresh(state, label);

  const { expression } = state;
  if (isDigitKey(label)) return { ...state, expression: appendDigit(expression, label) };
  if (label === '00') return { ...state, expression: appendDoubleZero(expression) };
  if (label === '.') return { ...state, expression: appendDecimal(expression) };
  if (isOperator(label)) return { ...state, expression: appendOperator(expression, label) };
  return state;
}
