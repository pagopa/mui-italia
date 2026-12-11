import {
  styled,
  Stack,
  Box,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableSortLabel,
} from '@mui/material';

type StyledCellWidthProps = {
  ownerState: {
    minWidth?: number | string;
    maxWidth?: number | string;
  };
};

/*
 * maxWidth limits the cell content and is the preferred width of the column. `break-word`, unlike
 * `anywhere`, doesn't lower the column's minimum width: only a word longer than the column breaks,
 * and when the space runs out the table scrolls instead of breaking the words of narrower columns.
 */
const cellWidthStyles = ({ minWidth, maxWidth }: StyledCellWidthProps['ownerState']) => ({
  minWidth,
  maxWidth,
  ...(maxWidth !== undefined && {
    width: maxWidth,
    '& > *': { maxWidth, overflowWrap: 'break-word' as const },
  }),
});

type StyledBodyCellProps = {
  ownerState: {
    minWidth?: number | string;
    maxWidth?: number | string;
    isLastRow: boolean;
    isActionCell?: boolean;
  };
};

/** @internal */
export const StyledRoot = styled(Box)(({ theme }) => ({
  backgroundColor: theme.colors.neutral.grey[100],
  borderRadius: theme.shape.radius[8],
  padding: theme.spacing(1),
  width: '100%',
}));

/**
 * @internal
 * Focusable only while the table is wider than it (see useScrollableRegion).
 */
export const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
}));

/** @internal */
export const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: theme.colors.neutral.grey[100],
}));

/** @internal */
export const StyledHeaderCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'ownerState',
})<StyledCellWidthProps>(({ theme, ownerState }) => ({
  padding: theme.spacing(1.5, 2),
  borderBottom: 'none',
  ...cellWidthStyles(ownerState),
}));

/** @internal */
export const StyledSortLabel = styled(TableSortLabel)(({ theme }) => ({
  '& .MuiTableSortLabel-icon': {
    opacity: 1,
  },
  '&.Mui-active .MuiTableSortLabel-icon': {
    color: 'inherit',
  },
   '&.Mui-focusVisible': {
     outline: `2px solid ${theme.palette.primary.main}`,
     outlineOffset: 2,
   },
}));

/** @internal */
export const StyledBody = styled(TableBody)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
}));

/** @internal */
export const StyledBodyCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'ownerState',
})<StyledBodyCellProps>(({ theme, ownerState }) => ({
  padding: theme.spacing(1.5, 2),
  ...cellWidthStyles(ownerState),
  borderBottom: ownerState.isLastRow ? 'none' : `1px solid ${theme.colors.neutral.grey[100]}`,
  ...(ownerState.isActionCell && {
    textAlign: 'right',
    whiteSpace: 'nowrap',
  }),
}));

/** @internal */
export const StyledActionStack = styled(Stack)({
  justifyContent: 'flex-end',
  alignItems: 'center',
});

/** @internal */
export const StyledPaginationWrapper = styled(Box)(({ theme }) => ({
  paddingTop: theme.spacing(1),
  '& .mipagination-items-per-page-select': {
    backgroundColor: theme.palette.common.white,
  },
}));
