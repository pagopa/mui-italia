'use client';

import { InputLabel, Select as MuiSelect, styled, type Theme } from '@mui/material';

export const StyledInputLabel = styled(InputLabel)(({ theme }) => ({
  '&.MuiInputLabel-root': {
    fontSize: theme.typography.fontSize,
  },
}));

// Default minimum width of a field without fullWidth: 272px, or the available width when it's
// narrower (WCAG 1.4.10 Reflow). It goes on the form control, not on the select: the form control
// is inline-flex and shrinks to its content, so a percentage on the select would resolve against
// the content and an empty field would become narrow.
export const formControlMinWidth = (theme: Theme) => ({
  minWidth: `min(${theme.spacing(34)}, 100%)`,
});

export const StyledSelect = styled(MuiSelect)(({ theme }) => ({
  '&.MuiOutlinedInput-root': {
    borderRadius: theme.shape.radius[8],
    padding: theme.spacing(1.5),
  },
  '&.Mui-disabled': {
    backgroundColor: theme.colors.neutral.grey[50],
  },
  '& .MuiSelect-select': {
    padding: theme.spacing(0),
  },
  '& .MuiOutlinedInput-notchedOutline > legend > span': {
    paddingRight: 0,
  },
  '&.Mui-error .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.error.main,
  },
  '&.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.error.main,
  },
}));
