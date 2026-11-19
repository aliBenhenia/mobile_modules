import { fireEvent, render, screen } from '@testing-library/react-native';
import App, { INITIAL_TEXT } from '../App';

describe('ex00 - A basic display', () => {
  let logSpy: jest.SpyInstance;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it('renders the text and the button', async () => {
    await render(<App />);
    expect(screen.getByText(INITIAL_TEXT)).toBeOnTheScreen();
    expect(screen.getByRole('button')).toBeOnTheScreen();
  });

  it('logs "Button pressed" on each press', async () => {
    await render(<App />);
    const button = screen.getByRole('button');
    await fireEvent.press(button);
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith('Button pressed');
    await fireEvent.press(button);
    expect(logSpy).toHaveBeenCalledTimes(2);
  });

  it('keeps the text unchanged after pressing', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByRole('button'));
    expect(screen.getByTestId('display-text')).toHaveTextContent(INITIAL_TEXT);
  });
});
