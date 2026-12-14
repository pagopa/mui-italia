'use client';

import { InputLabel, Select as MuiSelect, styled, type Theme } from '@mui/material';

export const StyledInputLabel = styled(InputLabel)(({ theme }) => ({
  '&.MuiInputLabel-root': {
    fontSize: theme.typography.fontSize,
  },
  // At rest (empty field) the label sits where the value goes: 12px from the left and centered in
  // the 48px field. MUI's default, translate(14px, 16px), is for its 56px outlined field.
  '&.MuiInputLabel-outlined:not(.MuiInputLabel-shrink)': {
    transform: `translate(${theme.spacing(1.5)}, ${theme.spacing(1.5)}) scale(1)`,
  },
  // As in the Figma Select component, in error only the border and the message turn red: the
  // label stays grey, also with the focus (MIFormControl colors every .Mui-error descendant red)
  '&.MuiInputLabel-root.Mui-error, &.MuiInputLabel-root.Mui-error.Mui-focused': {
    color: theme.palette.text.secondary,
  },
}));

// Class of the field while it has the keyboard focus with the menu closed (Figma "Focus" state)
export const focusVisibleClassName = 'MISelect-focusVisible';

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
  // Arrow (Figma Select, "Hover & Focus"): text color; primary when the field is focused or open.
  // In error it stays dark with the focus too, and turns primary only with the menu open.
  '& .MuiSelect-icon': {
    color: theme.palette.text.primary,
  },
  '&.Mui-focused:not(.Mui-error) .MuiSelect-icon, & .MuiSelect-iconOpen': {
    color: theme.palette.primary.main,
  },
  // Hover: a darker border, no blue. Not in error, focus or disabled, which keep their border
  '&:hover:not(.Mui-focused):not(.Mui-error):not(.Mui-disabled) .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.colors.neutral.grey[850],
  },
  // Keyboard focus with the menu closed: a ring 2px outside the field, error color in error.
  // Driven by MUI's focus-visible detection (a class), not by :focus-visible (Safari 15.4+).
  // With the menu open the focus is in the list, so the ring goes away (Figma "Active" state).
  [`&.${focusVisibleClassName}`]: {
    outline: `2px solid ${theme.colors.blue[400]}`,
    outlineOffset: '2px',
  },
  [`&.${focusVisibleClassName}.Mui-error`]: {
    outlineColor: theme.colors.error[500],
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
