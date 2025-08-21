export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  /** Optional custom cell renderer (safe extension) */
  render?: (value: unknown, record: T, rowIndex: number) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean; // assignment prop
  onRowSelect?: (selectedRows: T[]) => void;
  /** Safe extensions */
  selectionMode?: 'single' | 'multiple';
  rowKey?: keyof T; // defaults to 'id'
  className?: string;
}
