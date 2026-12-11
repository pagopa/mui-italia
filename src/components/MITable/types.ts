import type { BoxProps, TableCellProps } from '@mui/material';
import type { HTMLAttributes, ReactNode, TableHTMLAttributes } from 'react';

import type { MIPaginationProps } from '@components/MIPagination';

type DataAttributes = {
  [key: `data-${string}`]: string | number | boolean | undefined;
};

type MITableColumnBase<RowData> = {
  id: string;
  renderCell: (row: RowData) => ReactNode;
  align?: TableCellProps['align'];
  minWidth?: number | string;
  maxWidth?: number | string;
  sortable?: boolean;
  sortDirection?: 'asc' | 'desc';
  onSort?: () => void;
};

export type MITableColumn<RowData> = MITableColumnBase<RowData> &
  (
    | {
        isAction?: false;
        header: string;
      }
    | {
        isAction: true;
        /**
         * Not rendered: all action columns share one header, named by
         * `localeText.actionsHeader`.
         */
        header?: string;
      }
  );

export interface MITableLocaleText {
  /**
   * Visually hidden text of the header above the action columns, read by screen readers.
   * @default 'Actions'
   */
  actionsHeader?: string;
}

export type MITableProps<RowData> = Pick<BoxProps, 'sx'> & {
  columns: Array<MITableColumn<RowData>>;
  rows: Array<RowData>;
  isLoading?: boolean;
  getRowId?: (row: RowData, index: number) => string | number;
  pagination?: MIPaginationProps;
  containerProps?: Omit<HTMLAttributes<HTMLDivElement>, 'children'> & DataAttributes;
  desktopTableProps?: Omit<TableHTMLAttributes<HTMLTableElement>, 'children'> & DataAttributes;
  mobileTableProps?: Omit<HTMLAttributes<HTMLDivElement>, 'children'> & DataAttributes;
  localeText?: MITableLocaleText;
};
