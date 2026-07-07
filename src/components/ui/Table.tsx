import { type ReactNode } from 'react';

type ColumnAlign = 'left' | 'center' | 'right';

interface Column<T> {
  key: keyof T & string;
  header: string;
  align?: ColumnAlign;
  format?: (value: T[keyof T], row: T) => ReactNode;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  stickyHeader?: boolean;
  zebraStripe?: boolean;
  highlightOnHover?: boolean;
  footerRow?: Record<string, ReactNode>;
  className?: string;
  keyField?: keyof T & string;
}

const alignmentClass: Record<ColumnAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right tabular-nums',
};

export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  stickyHeader = false,
  zebraStripe = false,
  highlightOnHover = true,
  footerRow,
  className = '',
  keyField,
}: TableProps<T>) {
  const getKey = (row: T, index: number): string => {
    if (keyField && row[keyField] !== undefined) {
      return String(row[keyField]);
    }
    return String(index);
  };

  return (
    <div className={`overflow-x-auto rounded-xl border border-border ${className}`}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr
            className={`border-b border-border bg-surface-secondary ${
              stickyHeader ? 'sticky top-0 z-10' : ''
            }`}
          >
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-tertiary ${
                  alignmentClass[col.align ?? 'left']
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={getKey(row, rowIndex)}
              className={`border-b border-border-subtle transition-colors ${
                zebraStripe && rowIndex % 2 === 1
                  ? 'bg-surface-secondary/50'
                  : ''
              } ${highlightOnHover ? 'hover:bg-surface-tertiary/50' : ''}`}
            >
              {columns.map((col) => {
                const cellValue = row[col.key];
                const formatted = col.format
                  ? col.format(cellValue, row)
                  : (cellValue as ReactNode);

                return (
                  <td
                    key={col.key}
                    className={`px-4 py-3 text-text-primary ${
                      alignmentClass[col.align ?? 'left']
                    }`}
                  >
                    {formatted}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>

        {footerRow && (
          <tfoot>
            <tr className="border-t border-border bg-surface-secondary">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-3 text-sm font-semibold text-text-primary ${
                    alignmentClass[col.align ?? 'left']
                  }`}
                >
                  {footerRow[col.key] ?? ''}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
