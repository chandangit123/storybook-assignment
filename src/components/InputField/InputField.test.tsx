import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InputField } from '../InputField';

test('renders label and updates value', async () => {
  const user = userEvent.setup();
  let value = '';
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => (value = e.target.value);

  render(<InputField label="Email" placeholder="type" value={value} onChange={onChange} />);
  const input = screen.getByPlaceholderText('type');
  await user.type(input, 'abc');
  expect(value).toBe('abc');
});

test('shows error when invalid', () => {
  render(<InputField label="Field" invalid errorMessage="Bad" />);
  expect(screen.getByText('Bad')).toBeInTheDocument();
});

test('clear button clears input', async () => {
  const user = userEvent.setup();
  let value = 'hello';
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => (value = e.target.value);

  render(<InputField label="Search" value={value} onChange={onChange} clearable />);
  await user.click(screen.getByRole('button', { name: /clear input/i }));
  expect(value).toBe('');
});
