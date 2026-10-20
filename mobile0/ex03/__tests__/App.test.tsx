import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';
import { ALL_KEY_LABELS } from '../src/constants/keys';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockDimensions: jest.Mock = jest.requireMock(
  'react-native/Libraries/Utilities/useWindowDimensions',
).default;

const setWindow = (width: number, height: number) =>
  mockDimensions.mockReturnValue({ width, height, scale: 2, fontScale: 1 });

async function press(sequence: string) {
  for (const label of sequence.split(' ')) {
    await fireEvent.press(screen.getByRole('button', { name: label }));
  }
}

const expectDisplays = (expression: string, result: string) => {
  expect(screen.getByTestId('expression')).toHaveTextContent(expression, { exact: true });
  expect(screen.getByTestId('result')).toHaveTextContent(result, { exact: true });
};

describe('ex03 - It\'s alive! (UI flows)', () => {
  let logSpy: jest.SpiedFunction<typeof console.log>;

  beforeEach(async () => {
    setWindow(390, 844);
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    await render(<App />);
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it('keeps the ex02 design: title, 0/0 displays and all buttons', () => {
    expect(screen.getByTestId('app-title')).toHaveTextContent('Calculator');
    expectDisplays('0', '0');
    expect(screen.getAllByRole('button')).toHaveLength(ALL_KEY_LABELS.length);
  });

  it('logs every button press', async () => {
    await press(ALL_KEY_LABELS.join(' '));
    expect(logSpy.mock.calls.map((call) => call[0])).toEqual(
      ALL_KEY_LABELS.map((label) => `button pressed :${label}`),
    );
  });

  it('respects operator precedence', async () => {
    await press('2 + 3 x 4 =');
    expectDisplays('2+3x4', '14');
  });

  it('handles unary minus after x', async () => {
    await press('5 x - 3 =');
    expectDisplays('5x-3', '-15');
  });

  it('formats floating point results', async () => {
    await press('. 1 + . 2 =');
    expectDisplays('0.1+0.2', '0.3');
  });

  it('shows Error on division by zero and recovers', async () => {
    await press('8 / 0 =');
    expectDisplays('8/0', 'Error');
    await press('4 + 1 =');
    expectDisplays('4+1', '5');
  });

  it('chains a new operation from the result', async () => {
    await press('6 x 7 =');
    expectDisplays('6x7', '42');
    await press('- 2 =');
    expectDisplays('42-2', '40');
  });

  it('replaces a trailing operator and ignores it on =', async () => {
    await press('9 + x');
    expectDisplays('9x', '0');
    await press('=');
    expectDisplays('9x', '9');
  });

  it('C deletes and AC resets', async () => {
    await press('1 2 3 C');
    expectDisplays('12', '0');
    await press('+ 1 = AC');
    expectDisplays('0', '0');
  });

  it('applies the 0, 00 and decimal rules', async () => {
    await press('0 00 5 00 . 2 . 5');
    expectDisplays('500.25', '0');
  });

  it('caps very long input', async () => {
    await press(Array.from({ length: 50 }, () => '7').join(' '));
    const shown = screen.getByTestId('expression').props.children as string;
    expect(shown).toHaveLength(40);
  });

  it('keeps working after rotating to landscape', async () => {
    setWindow(844, 390);
    await render(<App />);
    await press('1 . 5 x 4 =');
    expectDisplays('1.5x4', '6');
  });
});
