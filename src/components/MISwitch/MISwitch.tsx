'use client';

import { Report } from '@mui/icons-material';
import { FormControlLabel, Stack, Typography } from '@mui/material';
import MuiSwitch, { type SwitchProps } from '@mui/material/Switch';
import { styled } from '@mui/material/styles';
import { forwardRef, useId } from 'react';

type MISwitchContentProps =
  | { label: string; description?: string; error?: string }
  | { label?: undefined; description?: never; error?: never };

export type MISwitchProps = Omit<
  SwitchProps,
  'color' | 'size' | 'classes' | 'className' | 'style' | 'focusVisibleClassName'
> &
  MISwitchContentProps;

const StyledSwitch = styled(MuiSwitch)(({ theme }) => ({
  '& .MuiSwitch-switchBase': {
    '& + .MuiSwitch-track': {
      backgroundColor: theme.colors.neutral.grey[700],
    },
    '&.Mui-focusVisible': {
      '& .MuiSwitch-thumb': {
        color: theme.colors.neutral.grey[700],
      },
    },
    '&.Mui-checked': {
      '&.Mui-focusVisible': {
        '& .MuiSwitch-thumb': {
          color: theme.colors.blue[500],
        },
      },
      '& + .MuiSwitch-track': {
        backgroundColor: theme.colors.blue[500],
      },
    },
  },
}));

export const MISwitch = forwardRef<HTMLButtonElement, MISwitchProps>(
  ({ description, error, slotProps, label, ...props }, ref) => {
    const inputSlotProps = slotProps?.input;
    const id = useId();
    const labelId = label ? `${id}-label` : undefined;
    const descriptionId = description ? `${id}-description` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const details = (
      <>
        {label && (
          <Typography
            id={labelId}
            variant="body2"
            sx={{
              color: (theme) => theme.colors.neutral.black,
              fontWeight: (theme) => theme.typography.fontWeightMedium,
            }}
          >
            {label}
          </Typography>
        )}
        {description && (
          <Typography
            id={descriptionId}
            variant="body2"
            sx={{ color: (theme) => theme.colors.neutral.grey[700] }}
          >
            {description}
          </Typography>
        )}
        {error && (
          <Stack
            id={errorId}
            direction="row"
            sx={{ color: (theme) => theme.colors.error[600], alignItems: 'center', gap: 0.5 }}
          >
            <Report color="inherit" fontSize="small" aria-hidden="true" />
            <Typography color="inherit" variant="caption">
              {error}
            </Typography>
          </Stack>
        )}
      </>
    );

    return (
      <>
        <FormControlLabel
          control={
            <StyledSwitch
              ref={ref}
              {...props}
              slotProps={{
                ...slotProps,
                input: (ownerState) => {
                  const inputProps =
                    typeof inputSlotProps === 'function'
                      ? inputSlotProps(ownerState)
                      : inputSlotProps;

                  const describedBy = [inputProps?.['aria-describedby'], descriptionId, errorId]
                    .filter(Boolean)
                    .join(' ');

                  const labelledBy = [inputProps?.['aria-labelledby'], labelId]
                    .filter(Boolean)
                    .join(' ');

                  return {
                    ...inputProps,
                    ...(labelledBy ? { 'aria-labelledby': labelledBy } : {}),
                    ...(describedBy ? { 'aria-describedby': describedBy } : {}),
                    ...(error ? { 'aria-invalid': true } : {}),
                  };
                },
              }}
            />
          }
          label={label ? <Stack sx={{ ml: 1 }}>{details}</Stack> : null}
        />
      </>
    );
  }
);

MISwitch.displayName = 'MISwitch';

export default MISwitch;
