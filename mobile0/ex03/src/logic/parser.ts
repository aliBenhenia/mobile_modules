import { CalcError, type Token, tokenize } from './tokenizer';

class Parser {
  private position = 0;

  private readonly tokens: Token[];

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  parse(): number {
    if (this.tokens.length === 0) throw new CalcError('Empty expression');
    const value = this.parseExpression();
    if (this.position < this.tokens.length) throw new CalcError('Unexpected token');
    return value;
  }

  private peekOperator(): string | undefined {
    const token = this.tokens[this.position];
    return token?.type === 'operator' ? token.value : undefined;
  }

  private parseExpression(): number {
    let value = this.parseTerm();
    let operator = this.peekOperator();
    while (operator === '+' || operator === '-') {
      this.position += 1;
      const right = this.parseTerm();
      value = operator === '+' ? value + right : value - right;
      operator = this.peekOperator();
    }
    return value;
  }

  private parseTerm(): number {
    let value = this.parseFactor();
    let operator = this.peekOperator();
    while (operator === 'x' || operator === '/') {
      this.position += 1;
      const right = this.parseFactor();
      if (operator === '/') {
        if (right === 0) throw new CalcError('Division by zero');
        value /= right;
      } else {
        value *= right;
      }
      operator = this.peekOperator();
    }
    return value;
  }

  private parseFactor(): number {
    const token = this.tokens[this.position];
    if (token === undefined) throw new CalcError('Missing operand');
    this.position += 1;
    if (token.type === 'number') return token.value;
    if (token.value === '-') return -this.parseFactor();
    if (token.value === '+') return this.parseFactor();
    throw new CalcError(`Unexpected operator: ${token.value}`);
  }
}

export function evaluateExpression(source: string): number {
  return new Parser(tokenize(source)).parse();
}
