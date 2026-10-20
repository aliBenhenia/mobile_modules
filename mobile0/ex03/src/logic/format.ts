export const ERROR_TEXT = 'Error';

const SIGNIFICANT_DIGITS = 12;
const EXPONENT_DIGITS = 9;
const LARGE_LIMIT = 1e15;
const SMALL_LIMIT = 1e-9;

function trimExponential(value: number): string {
  const [mantissa, exponent] = value.toExponential(EXPONENT_DIGITS).split('e');
  const trimmedMantissa = mantissa.includes('.')
    ? mantissa.replace(/0+$/, '').replace(/\.$/, '')
    : mantissa;
  return `${trimmedMantissa}e${exponent}`;
}

export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return ERROR_TEXT;
  if (value === 0) return '0';
  const magnitude = Math.abs(value);
  if (magnitude >= LARGE_LIMIT || magnitude < SMALL_LIMIT) return trimExponential(value);
  if (Number.isInteger(value)) return String(value);
  const rounded = Number(value.toPrecision(SIGNIFICANT_DIGITS));
  if (rounded === 0) return '0';
  const text = String(rounded);
  return text.includes('e') ? trimExponential(rounded) : text;
}
