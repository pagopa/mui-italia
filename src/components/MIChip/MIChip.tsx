'use client';

import { CloseRounded as CloseRoundedIcon } from '@mui/icons-material';
import { ChipProps, Chip as MuiChip, styled, SxProps, useTheme, CSSObject } from '@mui/material';
import { EventHandler, forwardRef, KeyboardEvent } from 'react';

type AllowedMIChipColors =
  | 'default'
  | 'error'
  | 'success'
  | 'warning'
  | 'highlight'
  | 'neutral'
  | 'info';

type BaseMIChipProps = Omit<ChipProps, 'color' | 'deleteIcon' | 'onClick' | 'onDelete' | 'size'> & {
  sx?: SxProps;
  wrapLabel?: boolean;
};

// Props for the standard mode
type StandardMIChipProps = BaseMIChipProps & {
  color?: AllowedMIChipColors;
  onDelete?: never;
  deleteIconAriaLabel?: never;
};

// Props for the deletable mode, with color fixed to 'neutral'
type DeletableMIChipProps = BaseMIChipProps & {
  color?: 'neutral';
  variant?: 'filled';
  onDelete?: EventHandler<any>;
  deleteIconAriaLabel?: string;
};

export type MIChipProps = StandardMIChipProps | DeletableMIChipProps;

type StyledChipProps = { customColor: AllowedMIChipColors; wrapLabel: boolean };

const getLabelWrapStyles = (wrapLabel: boolean): CSSObject =>
  wrapLabel
    ? {
        whiteSpace: 'normal',
        textOverflow: 'clip',
        overflowWrap: 'anywhere',
        wordBreak: 'break-word',
      }
    : { whiteSpace: 'nowrap', textOverflow: 'ellipsis' };

const StyledChip = styled(MuiChip, {
  shouldForwardProp: (prop) => prop !== 'customColor' && prop !== 'wrapLabel',
})<StyledChipProps>(({ theme, customColor, wrapLabel, variant = 'filled' }) => ({
  height: 'auto',
  borderRadius: theme.spacing(5),
  wordWrap: 'break-word',
  '& .MuiChip-label': {
    fontSize: '0.75rem',
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: 1.5,
    letterSpacing: 0.5,
    padding: `3px ${theme.spacing(1)}`,
    ...getLabelWrapStyles(wrapLabel),
  },
  '& .MuiChip-deleteIcon': {
    color: theme.colors.blue[500],
    opacity: 1,
    // The X is the button: a 24×24 target (WCAG 2.5.8), as the icon frame in the Figma; the
    // glyph inside stays smaller. MUI's default is 22px. In px, not pxToRem: with the theme
    // typography pxToRem(24) is about 27px.
    fontSize: '24px',
  },
  '&&': {
    // outlined variant
    ...(variant === 'outlined' && {
      ...(customColor === 'default' && {
        color: theme.colors.blue[600],
        borderColor: theme.colors.blue[600],
      }),
      ...(customColor === 'neutral' && {
        color: theme.colors.neutral.black,
        borderColor: theme.colors.neutral.black,
      }),
      ...(customColor === 'warning' && {
        color: theme.colors.warning[850],
        borderColor: theme.colors.warning[850],
      }),
      ...(customColor === 'error' && {
        color: theme.colors.error[600],
        borderColor: theme.colors.error[600],
        backgroundColor: 'transparent',
      }),
      ...(customColor === 'success' && {
        color: theme.colors.success[850],
        borderColor: theme.colors.success[850],
      }),
      ...(customColor === 'highlight' && {
        color: theme.colors.turquoise[850],
        borderColor: theme.colors.turquoise[850],
        backgroundColor: 'transparent',
      }),
      ...(customColor === 'info' && {
        color: theme.colors.info[850],
        borderColor: theme.colors.info[850],
      }),
    }),

    // filled variant
    ...(variant === 'filled' && {
      ...(customColor === 'default' && {
        backgroundColor: theme.colors.blue[50],
        color: theme.colors.blue[850],
      }),
      ...(customColor === 'error' && {
        backgroundColor: theme.colors.error[100],
        color: theme.colors.error[850],
      }),
      ...(customColor === 'success' && {
        backgroundColor: theme.colors.success[100],
        color: theme.colors.success[850],
      }),
      ...(customColor === 'warning' && {
        backgroundColor: theme.colors.warning[100],
        color: theme.colors.warning[850],
      }),
      ...(customColor === 'neutral' && {
        backgroundColor: theme.colors.neutral.grey[100],
        color: theme.colors.neutral.black,
      }),
      ...(customColor === 'highlight' && {
        backgroundColor: theme.colors.turquoise[50],
        color: theme.colors.turquoise[850],
      }),
      ...(customColor === 'info' && {
        backgroundColor: theme.colors.info[100],
        color: theme.colors.info[850],
      }),
    }),
  },
}));

const MIChip = forwardRef<HTMLDivElement, MIChipProps>((props, ref) => {
  const {
    color: colorProp,
    sx,
    label,
    onDelete,
    wrapLabel = false,
    'aria-label': ariaLabel,
    deleteIconAriaLabel,
    role,
    ...other
  } = props;

  const isDeletable = Boolean(onDelete);

  const color = colorProp ?? (isDeletable ? 'neutral' : 'default');

  const rootAriaLabel = isDeletable && deleteIconAriaLabel === undefined ? undefined : ariaLabel;

  const accessibilityProps = isDeletable ? { tabIndex: -1, role } : { role };
  const theme = useTheme();

  const deleteIconProps = {
    tabIndex: 0,
    role: 'button',
    'aria-label': deleteIconAriaLabel ?? ariaLabel ?? 'Delete',
    style: { cursor: 'pointer' },
    'aria-hidden': false,
    focusable: true,
    onKeyDown: (e: KeyboardEvent<SVGSVGElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        onDelete?.(e);
      }
    },
    sx: {
      color: theme.colors.blue[500],
      backgroundColor: 'transparent',
      borderRadius: 0,
    },
  };

  return (
    <StyledChip
      customColor={color}
      wrapLabel={wrapLabel}
      label={label}
      onDelete={onDelete}
      deleteIcon={<CloseRoundedIcon {...deleteIconProps} />}
      sx={sx}
      aria-label={rootAriaLabel}
      ref={ref}
      {...other}
      {...accessibilityProps}
    />
  );
});

MIChip.displayName = 'MIChip';

export default MIChip;
