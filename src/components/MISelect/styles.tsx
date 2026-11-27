'use client';

import { InputLabel, Select as MuiSelect, styled, type Theme } from '@mui/material';

export const StyledInputLabel = styled(InputLabel)(({ theme }) => ({
  '&.MuiInputLabel-root': {
    fontSize: theme.typography.fontSize,
  },
  // As in the Figma Select component, in error only the border and the message turn red: the
  // label keeps its usual colors (MIFormControl colors every .Mui-error descendant red)
  '&.MuiInputLabel-root.Mui-error': {
    color: theme.palette.text.secondary,
  },
  '&.MuiInputLabel-root.Mui-error.Mui-focused': {
    color: theme.palette.primary.main,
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
  // 48px high, as in the Figma Select component: 11px + 26px of content + 11px
  '&.MuiOutlinedInput-root': {
    borderRadius: theme.shape.radius[8],
    minHeight: theme.spacing(6),
    padding: theme.spacing(1.375, 1.5),
  },
  // In error the value keeps the text color: only the border and the message turn red
  '&.MuiOutlinedInput-root.Mui-error, & .MuiSelect-select.Mui-error': {
    color: theme.palette.text.primary,
  },
  // Arrow: text color, primary when the field is open, focused or in error (Figma Select)
  '& .MuiSelect-icon': {
    color: theme.palette.text.primary,
  },
  '&.Mui-focused .MuiSelect-icon, & .MuiSelect-iconOpen, &.Mui-error .MuiSelect-icon': {
    color: theme.palette.primary.main,
  },
  '& .MuiSelect-icon.Mui-disabled': {
    color: theme.palette.action.disabled,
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
