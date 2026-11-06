import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';

const KEYS = ['7', '8', '9', 'C', 'AC', '4', '5', '6', '+', '-', '1', '2', '3', 'x', '/', '0', '.', '00', '='];

beforeEach(() => jest.spyOn(console, 'log').mockImplementation(() => {}));
afterEach(() => jest.restoreAllMocks());

it('shows the title, both displays at 0 and every key', async () => {
  await render(<App />);
  expect(screen.getByTestId('app-title')).toHaveTextContent('Calculator');
  expect(screen.getByTestId('expression')).toHaveTextContent('0', { exact: true });
  expect(screen.getByTestId('result')).toHaveTextContent('0', { exact: true });
  expect(screen.getAllByRole('button')).toHaveLength(KEYS.length);
});

it('logs every key press and keeps the displays at 0', async () => {
  await render(<App />);
  for (const key of KEYS) {
    await fireEvent.press(screen.getByRole('button', { name: key }));
    expect(console.log).toHaveBeenLastCalledWith(`button pressed :${key}`);
  }
  expect(screen.getByTestId('expression')).toHaveTextContent('0', { exact: true });
  expect(screen.getByTestId('result')).toHaveTextContent('0', { exact: true });
});
