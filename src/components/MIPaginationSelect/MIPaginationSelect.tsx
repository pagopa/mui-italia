'use client';

import { Box, type SxProps, type Theme, Typography } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import { forwardRef, useId } from 'react';

import { MISelect, type MISelectProps } from '../MISelect';

export type MIPaginationSelectProps = Pick<
  MISelectProps,
  'options' | 'value' | 'onChange' | 'inputProps'
> & {
  /**
   * Visible text next to the select, which is also its accessible name. Translate it in the
   * product (e.g. "Elementi per pagina"). Default: "Items per page".
   */
  label?: string;
  id?: string;
  'data-testid'?: string;
};

const DEFAULT_LABEL = 'Items per page';
const IGNORED_INPUT_PROPS = ['aria-label', 'aria-labelledby'];

const paginationSelectSx: SxProps<Theme> = (theme) => ({
  '&.MuiOutlinedInput-root': {
    padding: 0,
    backgroundColor: theme.palette.background.paper,
  },
  '&.MuiOutlinedInput-root .MuiSelect-select.MuiSelect-outlined': {
    padding: theme.spacing(1.375, 5.5, 1.375, 1.5),
  },
  '& .MuiSelect-icon': {
    right: theme.spacing(1),
    color: 'inherit',
  },
});

const MIPaginationSelect = forwardRef<HTMLDivElement, MIPaginationSelectProps>(
  ({ label, options, value, onChange, inputProps, id, 'data-testid': dataTestId }, ref) => {
    const labelId = `${useId()}-label`;
    const resolvedLabel = label || DEFAULT_LABEL;
    // The name always comes from the text: aria-labelledby would win over an aria-label anyway,
    // and a different hidden name would break WCAG 2.5.3 (Label in Name)
    const resolvedInputProps = Object.fromEntries(
      Object.entries(inputProps ?? {}).filter(([key]) => !IGNORED_INPUT_PROPS.includes(key))
    );

    return (
      <Box
        data-testid={dataTestId}
        sx={{ alignItems: 'center', display: 'flex', gap: 0.75, position: 'relative' }}
      >
        {/* Below the sm breakpoint the text is hidden with CSS, as in the Figma, but stays the
            name of the select. CSS instead of useMediaQuery: no layout change after hydration */}
        <Typography
          component="span"
          id={labelId}
          variant="caption"
          sx={(theme) => ({ [theme.breakpoints.down('sm')]: visuallyHidden })}
        >
          {resolvedLabel}
        </Typography>
        {/* Compact select, about 96px as in the Figma .RowsPerPage component */}
        <Box sx={{ width: (theme) => theme.spacing(12), flex: '0 0 auto' }}>
          <MISelect
            ref={ref}
            id={id}
            fullWidth
            options={options}
            value={value}
            onChange={onChange}
            inputProps={resolvedInputProps}
            label={null}
            multiple={false}
            labelId={labelId}
            sx={paginationSelectSx}
          />
        </Box>
      </Box>
    );
  }
);

MIPaginationSelect.displayName = 'MIPaginationSelect';

export default MIPaginationSelect;
