import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from '../DataTable';

type User = { id: number; name: string; email: string; age: number };

const rows: User[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@math.io', age: 36 },
  { id: 2, name: 'Alan Turing', email: 'alan@ace.uk', age: 41 },
  { id: 3, name: 'Grace Hopper', email: 'grace@navy.mil', age: 85 },
];

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
] as const;

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
};
export default meta;
type Story = StoryObj<typeof DataTable<User>>;

export const Default: Story = { args: { data: rows, columns: columns as any } };
export const Sortable: Story = { args: { data: rows, columns: columns as any } };
export const SelectableMultiple: Story = {
  args: { data: rows, columns: columns as any, selectable: true, selectionMode: 'multiple' },
};
export const SelectableSingle: Story = {
  args: { data: rows, columns: columns as any, selectable: true, selectionMode: 'single' },
};
export const Loading: Story = { args: { data: rows, columns: columns as any, loading: true } };
export const Empty: Story = { args: { data: [], columns: columns as any } };
