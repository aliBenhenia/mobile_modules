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

const EXPECTED_LABELS = [
  '7', '8', '9', 'C', 'AC',
  '4', '5', '6', '+', '-',
  '1', '2', '3', 'x', '/',
  '0', '.', '00', '=',
];

describe('ex02 - Calculator design', () => {
  let logSpy: jest.SpiedFunction<typeof console.log>;

  beforeEach(() => {
    setWindow(390, 844);
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it('shows the "Calculator" app bar title', async () => {
    await render(<App />);
    expect(screen.getByTestId('app-title')).toHaveTextContent('Calculator');
  });

  it('shows expression and result displays both at 0', async () => {
    await render(<App />);
    expect(screen.getByTestId('expression')).toHaveTextContent('0', { exact: true });
    expect(screen.getByTestId('result')).toHaveTextContent('0', { exact: true });
  });

  it('defines the classic layout with every required key', () => {
    expect(ALL_KEY_LABELS).toEqual(EXPECTED_LABELS);
  });

  it('renders every button with its label', async () => {
    await render(<App />);
    expect(screen.getAllByRole('button')).toHaveLength(EXPECTED_LABELS.length);
    for (const label of EXPECTED_LABELS) {
      const button = screen.getByRole('button', { name: label });
      expect(button).toBeOnTheScreen();
      expect(button).toHaveTextContent(label, { exact: true });
    }
  });

  it.each(EXPECTED_LABELS)('logs "button pressed :%s" when pressed', async (label) => {
    await render(<App />);
    await fireEvent.press(screen.getByRole('button', { name: label }));
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(`button pressed :${label}`);
  });

  it('keeps both displays at 0 after pressing every button', async () => {
    await render(<App />);
    for (const label of EXPECTED_LABELS) {
      await fireEvent.press(screen.getByRole('button', { name: label }));
    }
    expect(logSpy).toHaveBeenCalledTimes(EXPECTED_LABELS.length);
    expect(screen.getByTestId('expression')).toHaveTextContent('0', { exact: true });
    expect(screen.getByTestId('result')).toHaveTextContent('0', { exact: true });
  });

  it.each([
    ['phone landscape', 844, 390],
    ['small phone portrait', 320, 480],
    ['small phone landscape', 480, 320],
    ['tablet landscape', 1366, 1024],
    ['tablet portrait', 1024, 1366],
    ['tiny window', 200, 150],
    ['zero-size window', 0, 0],
  ])('renders without crashing on %s (%ix%i)', async (_name, width, height) => {
    setWindow(width, height);
    await render(<App />);
    expect(screen.getAllByRole('button')).toHaveLength(EXPECTED_LABELS.length);
    expect(screen.getByTestId('keypad')).toBeOnTheScreen();
  });
});
