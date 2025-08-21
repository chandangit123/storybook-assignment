import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { DataTable } from '../DataTable';
import type { Column } from '../DataTable/types';

type Row = { id: number; name: string; age: number };

const rows: Row[] = [
  { id: 1, name: 'Charlie', age: 30 },
  { id: 2, name: 'Alice', age: 25 },
  { id: 3, name: 'Bob', age: 28 },
];

const cols: Column<Row>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

test('sorts by header click', async () => {
  const user = userEvent.setup();
  render(<DataTable<Row> data={rows} columns={cols} />);
  const nameHeader = screen.getByText('Name');
  await user.click(nameHeader);
  const cells = screen.getAllByRole('cell').map((c) => c.textContent);
  expect(cells.join(' ')).toMatch(/Alice.*Bob.*Charlie/);
});

test('row selection (multiple)', async () => {
  const user = userEvent.setup();
  const handle = vi.fn();
  render(
    <DataTable<Row>
      data={rows}
      columns={cols}
      selectable
      selectionMode="multiple"
      onRowSelect={handle}
    />
  );
  const firstCheckbox = screen.getAllByRole('checkbox')[0];
  await user.click(firstCheckbox);
  expect(handle).toHaveBeenCalled();
});
