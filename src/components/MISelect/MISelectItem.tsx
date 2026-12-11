'use client';

import { MenuItem as MuiMenuItem, type MenuItemProps } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { forwardRef, type ReactNode } from 'react';

import { optionFocusVisibleStyles } from './optionStyles';
import { SelectionIndicator, useSelectMultiple } from './SelectionIndicator';

export type MISelectItemProps = Omit<MenuItemProps, 'children'> & {
  children: ReactNode;
  startIcon?: ReactNode;
};

const StyledMenuItem = styled(MuiMenuItem)(({ theme }) => ({
  alignItems: 'center',
  columnGap: theme.spacing(1),
  minHeight: 'auto',
  padding: theme.spacing(1.2, 2),
  color: theme.palette.text.primary,
  fontSize: theme.typography.pxToRem(16),
  fontWeight: theme.typography.fontWeightMedium,
  lineHeight: 1.375,
  whiteSpace: 'normal',
  '& + &': {
    borderTop: `1px solid ${theme.palette.divider}`,
  },
  '&:hover': {
    backgroundColor: theme.colors.neutral.grey[50],
  },
  '&.Mui-selected': {
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.08),
    },
  },
  ...optionFocusVisibleStyles(theme),
}));

const StartIcon = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  flex: `0 0 ${theme.typography.pxToRem(22)}`,
  alignItems: 'center',
  justifyContent: 'center',
  height: theme.typography.pxToRem(22),
  color: theme.colors.neutral.grey[300],
  '& > svg': {
    width: theme.typography.pxToRem(16),
    height: theme.typography.pxToRem(16),
  },
}));

const Label = styled('span')({
  flex: '1 1 auto',
  minWidth: 0,
});

// The option of MISelect without renderOptions. MUI adds `selected`; the selection indicator
// (check mark or box) follows the select mode, given by MISelect.
const MISelectItem = forwardRef<HTMLLIElement, MISelectItemProps>(
  ({ children, startIcon, ...props }, ref) => {
    const multiple = useSelectMultiple();

    return (
      <StyledMenuItem ref={ref} {...props}>
        {startIcon != null && <StartIcon aria-hidden="true">{startIcon}</StartIcon>}
        <Label>{children}</Label>
        <SelectionIndicator selected={props.selected} multiple={multiple} />
      </StyledMenuItem>
    );
  }
);

MISelectItem.displayName = 'MISelectItem';

export default MISelectItem;
