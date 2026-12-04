import type { BoxProps, TableCellProps } from '@mui/material';
import type { HTMLAttributes, ReactNode, TableHTMLAttributes } from 'react';

import type { MIPaginationProps } from '@components/MIPagination';

import type { MITableEmptyStateProps } from './MITableEmptyState';

type DataAttributes = {
  [key: `data-${string}`]: string | number | boolean | undefined;
};

export type MITableColumn<RowData> = {
  id: string;
  header: string;
  renderCell: (row: RowData) => ReactNode;
  isAction?: boolean;
  align?: TableCellProps['align'];
  minWidth?: number | string;
  maxWidth?: number | string;
  sortable?: boolean;
  sortDirection?: 'asc' | 'desc';
  onSort?: () => void;
};

export type MITableProps<RowData> = Pick<BoxProps, 'sx'> & {
  columns: Array<MITableColumn<RowData>>;
  rows: Array<RowData>;
  /**
   * Shown instead of the table and the pagination when `rows` is empty and nothing is loading.
   * Without it, an empty table shows only the headers.
   */
  emptyState?: MITableEmptyStateProps;
  isLoading?: boolean;
  getRowId?: (row: RowData, index: number) => string | number;
  pagination?: MIPaginationProps;
  containerProps?: Omit<HTMLAttributes<HTMLDivElement>, 'children'> & DataAttributes;
  desktopTableProps?: Omit<TableHTMLAttributes<HTMLTableElement>, 'children'> & DataAttributes;
  mobileTableProps?: Omit<HTMLAttributes<HTMLDivElement>, 'children'> & DataAttributes;
};
