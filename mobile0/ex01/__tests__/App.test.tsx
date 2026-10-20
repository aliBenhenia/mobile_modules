import { fireEvent, render, screen } from '@testing-library/react-native';
import App, { HELLO_TEXT, INITIAL_TEXT } from '../App';

describe('ex01 - Say hello to the world', () => {
  let logSpy: jest.SpiedFunction<typeof console.log>;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it('starts with the initial text and a button', async () => {
    await render(<App />);
    expect(screen.getByTestId('display-text')).toHaveTextContent(INITIAL_TEXT);
    expect(screen.getByRole('button')).toBeOnTheScreen();
  });

  it('shows "Hello World!" after the first press and logs', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByRole('button'));
    expect(screen.getByTestId('display-text')).toHaveTextContent(HELLO_TEXT);
    expect(logSpy).toHaveBeenCalledWith('Button pressed');
  });

  it('keeps toggling across repeated presses', async () => {
    await render(<App />);
    const button = screen.getByRole('button');
    const expected = [HELLO_TEXT, INITIAL_TEXT, HELLO_TEXT, INITIAL_TEXT, HELLO_TEXT];
    for (const text of expected) {
      await fireEvent.press(button);
      expect(screen.getByTestId('display-text')).toHaveTextContent(text);
    }
    expect(logSpy).toHaveBeenCalledTimes(expected.length);
    logSpy.mock.calls.forEach((call) => expect(call).toEqual(['Button pressed']));
  });
});
