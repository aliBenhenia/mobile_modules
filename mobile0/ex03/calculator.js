// Calculator logic: what happens to the expression when a key is pressed.

export const MAX_LENGTH = 40;
export const INITIAL_STATE = { expression: '0', result: '0', justEvaluated: false };

const isOperator = (c) => c !== '' && c !== undefined && '+-x/'.includes(c);
const isMulDiv = (c) => c === 'x' || c === '/';
const fits = (text, extra) => text.length + extra <= MAX_LENGTH;

// The number currently being typed at the end of the expression ("12+3.5" -> "3.5").
const lastNumber = (text) => text.match(/[\d.]*(e[+-]?\d*)?$/)[0];

function addOperator(text, op) {
  if (text === '0' && op === '-') return '-';
  if (text === '-') return text;
  const last = text.slice(-1);
  const prev = text.slice(-2, -1);

  if (last === '.') return text.slice(0, -1) + op;
  if (isOperator(last)) {
    // "5x-" : the minus is a negative sign
    if (last === '-' && isMulDiv(prev)) return op === '-' ? text : text.slice(0, -2) + op;
    // "5x" + "-" : allow a negative number after x or /
    if (op === '-' && isMulDiv(last)) return fits(text, 1) ? text + op : text;
    return text.slice(0, -1) + op;
  }
  return fits(text, 1) ? text + op : text;
}

function addKey(text, key) {
  const num = lastNumber(text);

  if (/^\d$/.test(key)) {
    if (num === '0') return text.slice(0, -1) + key;
    return fits(text, 1) ? text + key : text;
  }
  if (key === '00') {
    if (num === '0') return text;
    if (num === '') return fits(text, 1) ? text + '0' : text;
    return fits(text, 2) ? text + '00' : text;
  }
  if (key === '.') {
    if (num.includes('.') || num.includes('e')) return text;
    if (num === '') return fits(text, 2) ? text + '0.' : text;
    return fits(text, 1) ? text + '.' : text;
  }
  if (isOperator(key)) return addOperator(text, key);
  return text;
}

function deleteLast(text) {
  return text.slice(0, -1).replace(/e[+-]?$/, '') || '0';
}

// Computes "2+3x-4" with x and / before + and -.
function calculate(text) {
  const tokens = text.match(/[\d.]+(e[+-]\d+)?|[+\-x/]/g) || [];
  const parts = []; // numbers and operators, alternating
  let sign = 1;
  for (const token of tokens) {
    if (!isOperator(token)) {
      parts.push(sign * Number(token));
      sign = 1;
    } else if (parts.length % 2 === 0) {
      if (token !== '-') return NaN; // operator where a number should be
      sign = -sign;
    } else {
      parts.push(token);
    }
  }

  let total = 0;
  let term = parts[0];
  for (let i = 1; i < parts.length; i += 2) {
    const op = parts[i];
    const n = parts[i + 1];
    if (op === 'x') term *= n;
    else if (op === '/') term /= n; // divide by 0 gives Infinity -> "Error"
    else {
      total += term;
      term = op === '+' ? n : -n;
    }
  }
  return total + term;
}

const toExponential = (n) => n.toExponential(9).replace(/\.?0+e/, 'e');

export function formatNumber(n) {
  if (!Number.isFinite(n)) return 'Error';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e15 || abs < 1e-9) return toExponential(n);
  if (Number.isInteger(n)) return String(n);
  const rounded = Number(n.toPrecision(12));
  return String(rounded).includes('e') ? toExponential(rounded) : String(rounded);
}

export function evaluate(expression) {
  const text = expression.replace(/[+\-x/]+$/, '');
  return text === '' ? '0' : formatNumber(calculate(text));
}

export function pressKey(state, key) {
  if (key === 'AC') return INITIAL_STATE;
  if (key === '=') return { ...state, result: evaluate(state.expression), justEvaluated: true };
  if (key === 'C') return { ...state, expression: deleteLast(state.expression), justEvaluated: false };

  if (state.justEvaluated) {
    // operator after "=" continues from the result, anything else starts over
    if (isOperator(key) && state.result !== 'Error') {
      return { ...state, expression: addOperator(state.result, key), justEvaluated: false };
    }
    return pressKey(INITIAL_STATE, key);
  }
  return { ...state, expression: addKey(state.expression, key) };
}
