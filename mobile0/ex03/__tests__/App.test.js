import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';

beforeEach(() => jest.spyOn(console, 'log').mockImplementation(() => {}));
afterEach(() => jest.restoreAllMocks());

const press = async (keys) => {
  for (const key of keys.split(' ')) await fireEvent.press(screen.getByRole('button', { name: key }));
};

it('shows the title and both displays at 0', async () => {
  await render(<App />);
  expect(screen.getByTestId('app-title')).toHaveTextContent('Calculator');
  expect(screen.getByTestId('expression')).toHaveTextContent('0', { exact: true });
  expect(screen.getByTestId('result')).toHaveTextContent('0', { exact: true });
  expect(screen.getAllByRole('button')).toHaveLength(19);
});

it('calculates and logs presses', async () => {
  await render(<App />);
  await press('2 + 3 x 4 =');
  expect(console.log).toHaveBeenCalledWith('button pressed :=');
  expect(screen.getByTestId('expression')).toHaveTextContent('2+3x4', { exact: true });
  expect(screen.getByTestId('result')).toHaveTextContent('14', { exact: true });
  await press('AC');
  expect(screen.getByTestId('result')).toHaveTextContent('0', { exact: true });
});
