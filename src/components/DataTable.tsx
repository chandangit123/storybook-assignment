import React from 'react';
import { cn } from '../../utils/cn';
import type { Column, DataTableProps } from './DataTable/types';

function getKey<T>(row: T, rowKey?: keyof T) {
  const keyField = rowKey ?? ('id' as keyof T);
  const k = row[keyField];
  if (k === undefined) throw new Error(`Row key "${String(keyField)}" missing on row`);
  return String(k);
}

function compare(a: unknown, b: unknown) {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  const da = new Date(String(a)); const db = new Date(String(b));
  if (!isNaN(+da) && !isNaN(+db)) return +da - +db;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

export function DataTable<T>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
  selectionMode = 'multiple',
  rowKey,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<{ key?: keyof T; dir: 'asc' | 'desc' }>({ dir: 'asc' });
  const [selected, setSelected] = React.useState<Set<string>>(new Set());

  const sorted = React.useMemo(() => {
    if (!sort.key) return data;
    const key = sort.key;
    const copy = [...data];
    copy.sort((ra, rb) => {
      const res = compare((ra as any)[key], (rb as any)[key]);
      return sort.dir === 'asc' ? res : -res;
    });
    return copy;
  }, [data, sort.key, sort.dir]);

  const toggleRow = (row: T) => {
    const key = getKey(row, rowKey);
    const next = new Set(selected);
    if (selectionMode === 'single') {
      next.clear();
      next.add(key);
    } else {
      next.has(key) ? next.delete(key) : next.add(key);
    }
    setSelected(next);
    onRowSelect?.(sorted.filter(r => next.has(getKey(r, rowKey))));
  };

  const allKeys = sorted.map(r => getKey(r, rowKey));
  const allSelected = allKeys.length > 0 && allKeys.every(k => selected.has(k));
  const toggleAll = () => {
    if (selectionMode === 'single') return;
    const next = new Set(selected);
    if (allSelected) allKeys.forEach(k => next.delete(k));
    else allKeys.forEach(k => next.add(k));
    setSelected(next);
    onRowSelect?.(sorted.filter(r => next.has(getKey(r, rowKey))));
  };

  const setSortFor = (col: Column<T>) => {
    if (!col.sortable) return;
    const key = col.dataIndex as keyof T;
    setSort(s => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }));
  };

  return (
    <div className={cn('w-full overflow-x-auto rounded-lg border border-gray-200 dark:border-zinc-800', className)}>
      {loading ? (
        <div className="p-4 text-center text-gray-500">Loading…</div>
      ) : data.length === 0 ? (
        <div className="p-6 text-center text-gray-500">No data available</div>
      ) : (
        <table className="min-w-full border-collapse text-left">
          <thead className="bg-gray-50 dark:bg-zinc-900">
            <tr>
              {selectable && (
                <th className="p-3">
                  {selectionMode === 'multiple' ? (
                    <input
                      type="checkbox"
                      aria-label="Select all rows"
                      checked={allSelected}
                      onChange={toggleAll}
                    />
                  ) : null}
                </th>
              )}
              {columns.map((c) => {
                const isSorted = sort.key === c.dataIndex;
                const ariaSort = c.sortable ? (isSorted ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none') : undefined;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={ariaSort as any}
                    className={cn('p-3 text-sm font-semibold text-gray-700 dark:text-zinc-200',
                      c.sortable && 'cursor-pointer select-none')}
                    onClick={() => setSortFor(c)}
                  >
                    <span className="inline-flex items-center gap-1">
                      {c.title}
                      {c.sortable && (
                        <span aria-hidden className="text-xs">{isSorted ? (sort.dir === 'asc' ? '▲' : '▼') : '↕'}</span>
                      )}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, idx) => {
              const key = getKey(row, rowKey);
              const isSelected = selected.has(key);
              return (
                <tr
                  key={key}
                  className={cn('border-t border-gray-100 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900',
                    isSelected && 'bg-blue-50 dark:bg-blue-950/30')}
                >
                  {selectable && (
                    <td className="p-3 align-middle">
                      <input
                        type={selectionMode === 'single' ? 'radio' : 'checkbox'}
                        name="row-select"
                        aria-label={`Select row ${idx + 1}`}
                        checked={isSelected}
                        onChange={() => toggleRow(row)}
                      />
                    </td>
                  )}
                  {columns.map((c) => {
                    const raw = (row as any)[c.dataIndex];
                    return (
                      <td key={c.key} className="p-3 text-sm text-gray-800 dark:text-zinc-200">
                        {c.render ? c.render(raw, row, idx) : String(raw ?? '')}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
