import { styled, Stack, Box, TableBody, TableCell, TableHead, TableSortLabel } from '@mui/material';

type StyledCellWidthProps = {
  ownerState: {
    minWidth?: number | string;
    maxWidth?: number | string;
  };
};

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
  minWidth: ownerState.minWidth,
  maxWidth: ownerState.maxWidth,
  ...(ownerState.maxWidth !== undefined && {
    width: ownerState.maxWidth,
    overflowWrap: 'anywhere',
    '& > *': { maxWidth: ownerState.maxWidth },
    '& .MuiTableSortLabel-root > .MuiTypography-root': { minWidth: 0 },
  }),
}));

/** @internal */
export const StyledSortLabel = styled(TableSortLabel)(({ theme }) => ({
  // MUI hides the arrow at rest, shows it at half opacity on hover and in full on the sorted column.
  // Keyboard users get the same hint as mouse users.
  '&.Mui-focusVisible .MuiTableSortLabel-icon': {
    opacity: 0.5,
  },
  '&.Mui-active .MuiTableSortLabel-icon': {
    color: 'inherit',
    opacity: 1,
  },
  '&.Mui-focusVisible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
  // `styled` drops the `component` prop from the types of MUI's polymorphic components.
})) as typeof TableSortLabel;

/** @internal */
export const StyledBody = styled(TableBody)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
}));

/** @internal */
export const StyledBodyCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'ownerState',
})<StyledBodyCellProps>(({ theme, ownerState }) => ({
  padding: theme.spacing(1.5, 2),
  minWidth: ownerState.minWidth,
  maxWidth: ownerState.maxWidth,
  ...(ownerState.maxWidth !== undefined && {
    width: ownerState.maxWidth,
    overflowWrap: 'anywhere',
    '& > *': { maxWidth: ownerState.maxWidth },
  }),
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
