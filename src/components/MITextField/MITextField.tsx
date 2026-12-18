'use client';

import {
  CheckCircleRounded as CheckCircleRoundedIcon,
  Close as CloseIcon,
  ReportRounded as ReportRoundedIcon,
} from '@mui/icons-material';
import { InputAdornment, TextFieldProps, Theme, useMediaQuery } from '@mui/material';
import React from 'react';
import { MIIconButton } from '../MIIconButton';
import { StyledTextField } from './StyledTextField';

const validationIcons = {
  success: <CheckCircleRoundedIcon color="success" />,
  error: <ReportRoundedIcon color="error" />,
} as const;

export type MITextFieldProps = Omit<TextFieldProps, 'size'> & {
  success?: boolean;
  onDelete?: () => void;
};

export const MITextField: React.FC<MITextFieldProps> = ({
  slotProps,
  error,
  success,
  fullWidth,
  disabled,
  onDelete,
  ...props
}) => {
  const inputSlotProps = slotProps?.input;
  const isSuccess = !error && Boolean(success);
  const validationIcon = error
    ? validationIcons.error
    : isSuccess
      ? validationIcons.success
      : undefined;

  function getDefaultAriaLabels() {
    if (typeof window !== 'undefined') {
      const activeLang = window.document.documentElement.lang.trim().toLowerCase().split('-')[0];

      switch (activeLang) {
        case 'fr':
          return 'Effacer la saisie';
        case 'en':
          return 'Clear input';
        case 'es':
          return 'Borrar entrada';
        case 'de':
          return 'Eingabe löschen';
      }
    }

    return 'Pulisci input';
  }

  const actionIconsAdornment = onDelete ? (
    <InputAdornment position="end">
      <MIIconButton
        aria-label={getDefaultAriaLabels()}
        onClick={onDelete}
        edge="end"
        disabled={disabled}
      >
        <CloseIcon
          sx={{
            color: (theme) => (disabled ? theme.palette.text.disabled : theme.colors.neutral.black),
          }}
        />
      </MIIconButton>
    </InputAdornment>
  ) : undefined;

  const validationAdornment = validationIcon ? (
    <InputAdornment position="end">{validationIcon}</InputAdornment>
  ) : undefined;

  const isMobileResolution = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));
  const effectiveFullWidth = isMobileResolution ? true : (fullWidth ?? true);

  return (
    <StyledTextField
      {...props}
      size="medium"
      error={error}
      disabled={disabled}
      successState={isSuccess}
      fullWidth={effectiveFullWidth}
      slotProps={{
        ...slotProps,
        input: (ownerState) => {
          const inputProps =
            typeof inputSlotProps === 'function' ? inputSlotProps(ownerState) : inputSlotProps;

          const endAdornment =
            inputProps?.endAdornment ?? actionIconsAdornment ?? validationAdornment;

          return { ...inputProps, endAdornment };
        },
      }}
    />
  );
};
