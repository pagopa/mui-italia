'use client';

import { useId } from 'react';
import { ArrowDownward as ArrowDownwardIcon } from '@mui/icons-material';
import { Box, Table, TableContainer, TableRow, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { MIDivider } from '@components/MIDivider';
import { MIPagination } from '@components/MIPagination';

import type { MITableProps } from './types';
import MITableEmptyState from './MITableEmptyState';
import MITableSkeleton from './MITableSkeleton';
import {
  StyledRoot,
  StyledTableHead,
  StyledHeaderCell,
  StyledSortLabel,
  StyledBody,
  StyledBodyCell,
  StyledActionStack,
  StyledPaginationWrapper,
} from './style/commonStyle';
import {
  StyledMobileRows,
  StyledMobileRow,
  StyledMobileCell,
  StyledMobileHeaderText,
  StyledMobileCellContent,
  StyledMobileCellText,
  StyledMobileActions,
} from './style/mobileStyle';

const MITable = <RowData,>({
  columns,
  rows,
  emptyState,
  isLoading = false,
  getRowId,
  pagination,
  sx,
  containerProps,
  desktopTableProps,
  mobileTableProps,
}: MITableProps<RowData>) => {
  const tableId = useId();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const contentColumns = columns.filter((column) => !column.isAction);
  const actionColumns = columns.filter((column) => column.isAction);
  const hasActionColumns = actionColumns.length > 0;

  const paginationItemsPerPageOptions = pagination?.itemsPerPageOptions
    ? {
        ...pagination.itemsPerPageOptions,
        inputProps: {
          ...pagination.itemsPerPageOptions.inputProps,
        },
      }
    : undefined;
  const hasMobileAccessibleName =
    mobileTableProps?.['aria-label'] !== undefined ||
    mobileTableProps?.['aria-labelledby'] !== undefined;
  const mobileRowsRole = mobileTableProps?.role ?? (hasMobileAccessibleName ? 'group' : undefined);

  const tableRows = isLoading
    ? []
    : rows.map((row, index) => ({ row, rowId: getRowId?.(row, index) ?? index }));

  // Without rows there is nothing to paginate: the message replaces the table and the pagination.
  if (emptyState && !isLoading && rows.length === 0) {
    return (
      <StyledRoot sx={sx} {...containerProps}>
        <MITableEmptyState {...emptyState} />
      </StyledRoot>
    );
  }

  return (
    <StyledRoot sx={sx} {...containerProps}>
      <Box>
        {isMobile ? (
          <StyledMobileRows
            divider={<MIDivider />}
            {...mobileTableProps}
            role={mobileRowsRole}
            aria-busy={isLoading || mobileTableProps?.['aria-busy']}
          >
            {isLoading && <MITableSkeleton columns={columns} isMobile />}
            {tableRows.map(({ row, rowId }) => (
              <StyledMobileRow key={rowId} spacing={1}>
                <Box component="dl" sx={{ margin: 0 }}>
                  {contentColumns.map((column) => {
                    const alignItems = column.align === 'right' ? 'flex-end' : 'flex-start';
                    const mobileTermId = `mi-table-${tableId}-${String(rowId)}-${column.id}-term`;
                    const cellContent = column.renderCell(row);

                    return (
                      <StyledMobileCell
                        key={column.id}
                        direction="column"
                        spacing={1}
                        alignItems={alignItems}
                      >
                        <Box component="dt" id={mobileTermId}>
                          <StyledMobileHeaderText variant="body2">
                            {column.header}
                          </StyledMobileHeaderText>
                        </Box>
                        <Box
                          component="dd"
                          aria-labelledby={mobileTermId}
                          sx={{
                            margin: 0,
                            width: '100%',
                          }}
                        >
                          <StyledMobileCellContent spacing={0.25} ownerState={{ alignItems }}>
                            {typeof cellContent === 'string' ? (
                              <StyledMobileCellText variant="body2">
                                {cellContent}
                              </StyledMobileCellText>
                            ) : (
                              cellContent
                            )}
                          </StyledMobileCellContent>
                        </Box>
                      </StyledMobileCell>
                    );
                  })}
                </Box>

                {hasActionColumns && (
                  <StyledMobileActions
                    direction="row"
                    justifyContent="flex-end"
                    alignItems="center"
                    spacing={1}
                  >
                    {actionColumns.map((column) => (
                      <Box key={column.id}>{column.renderCell(row)}</Box>
                    ))}
                  </StyledMobileActions>
                )}
              </StyledMobileRow>
            ))}
          </StyledMobileRows>
        ) : (
          <TableContainer>
            <Table
              size="small"
              {...desktopTableProps}
              aria-busy={isLoading || desktopTableProps?.['aria-busy']}
            >
              <StyledTableHead>
                <TableRow>
                  {contentColumns.map((column) => {
                    const isSortable = Boolean(column.sortable);
                    const direction = column.sortDirection ?? 'asc';

                    return (
                      <StyledHeaderCell
                        key={column.id}
                        align={column.align}
                        ownerState={{ minWidth: column.minWidth, maxWidth: column.maxWidth }}
                        sortDirection={isSortable ? (column.sortDirection ?? false) : false}
                      >
                        {isSortable ? (
                          <StyledSortLabel
                            active
                            direction={direction}
                            onClick={column.onSort}
                            IconComponent={ArrowDownwardIcon}
                          >
                            <Typography variant="body2" fontWeight={600}>
                              {column.header}
                            </Typography>
                          </StyledSortLabel>
                        ) : (
                          <Typography variant="body2" fontWeight={600}>
                            {column.header}
                          </Typography>
                        )}
                      </StyledHeaderCell>
                    );
                  })}

                  {hasActionColumns && <StyledHeaderCell ownerState={{ minWidth: undefined }} />}
                </TableRow>
              </StyledTableHead>

              <StyledBody>
                {isLoading && <MITableSkeleton columns={columns} isMobile={false} />}
                {tableRows.map(({ row, rowId }, index) => {
                  const isLastRow = index === tableRows.length - 1;

                  return (
                    <TableRow key={rowId}>
                      {contentColumns.map((column) => (
                        <StyledBodyCell
                          key={column.id}
                          align={column.align}
                          ownerState={{
                            minWidth: column.minWidth,
                            maxWidth: column.maxWidth,
                            isLastRow,
                          }}
                        >
                          <Typography component="div" variant="body2">
                            {column.renderCell(row)}
                          </Typography>
                        </StyledBodyCell>
                      ))}

                      {hasActionColumns && (
                        <StyledBodyCell
                          ownerState={{
                            minWidth: undefined,
                            isLastRow,
                            isActionCell: true,
                          }}
                        >
                          <StyledActionStack direction="row" spacing={1}>
                            {actionColumns.map((column) => (
                              <Box key={column.id}>{column.renderCell(row)}</Box>
                            ))}
                          </StyledActionStack>
                        </StyledBodyCell>
                      )}
                    </TableRow>
                  );
                })}
              </StyledBody>
            </Table>
          </TableContainer>
        )}

        {pagination && (
          <StyledPaginationWrapper hidden={isLoading}>
            <MIPagination {...pagination} itemsPerPageOptions={paginationItemsPerPageOptions} />
          </StyledPaginationWrapper>
        )}
      </Box>
    </StyledRoot>
  );
};

MITable.displayName = 'MITable';

export default MITable;
