import type { Meta, StoryObj } from '@storybook/react';
import { InputField } from '../InputField';
import { useState } from 'react';

const meta: Meta<typeof InputField> = {
  component: InputField,
  title: 'Components/InputField',
  parameters: { controls: { sort: 'requiredFirst' } },
};
export default meta;
type Story = StoryObj<typeof InputField>;

const Controlled = (args: any) => {
  const [val, setVal] = useState('');
  return <InputField {...args} value={val} onChange={(e) => setVal(e.target.value)} />;
};

export const Outlined: Story = {
  render: Controlled,
  args: { label: 'Email', placeholder: 'you@example.com', helperText: 'We’ll never share your email.', variant: 'outlined' }
};

export const Filled: Story = { render: Controlled, args: { label: 'Name', variant: 'filled', placeholder: 'Jane Doe' } };
export const Ghost: Story = { render: Controlled, args: { label: 'Search', variant: 'ghost', placeholder: 'Type to search...' } };
export const Sizes: Story = { render: Controlled, args: { label: 'Large', size: 'lg', placeholder: 'Large size' } };
export const Invalid: Story = { render: Controlled, args: { label: 'Username', invalid: true, errorMessage: 'This is required.' } };
export const Password: Story = { render: Controlled, args: { label: 'Password', type: 'password', placeholder: '•••••••' } };
export const Loading: Story = { render: Controlled, args: { label: 'Fetching', loading: true, placeholder: 'Loading...' } };
export const Clearable: Story = { render: Controlled, args: { label: 'Search', clearable: true, placeholder: 'Clear me' } };
