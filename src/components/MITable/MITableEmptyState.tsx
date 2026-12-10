'use client';

import type { ReactNode } from 'react';
import { Box, Stack, Typography, styled } from '@mui/material';

export type MITableEmptyStateProps = {
  /**
   * Decorative pictogram, for example `<IllusMIInbox />`. It is hidden from screen readers.
   */
  pictogram?: ReactNode;
  /** Short message, for example "Nessun avviso trovato". */
  title: string;
  /** Explains why the table is empty or what to do next. */
  description?: string;
  /** Optional text link or text button, for example "Rimuovi filtri". */
  action?: ReactNode;
};

const StyledEmptyState = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  backgroundColor: theme.palette.common.white,
  padding: theme.spacing(4, 2, 3),
  textAlign: 'center',
}));

const StyledPictogram = styled(Box)(({ theme }) => ({
  display: 'flex',
  width: theme.spacing(7),
  height: theme.spacing(7),
  marginBottom: theme.spacing(2),
  '& svg': { width: '100%', height: '100%' },
}));

/**
 * @internal
 * Takes the place of the table and the pagination when there are no rows (see MITable).
 */
const MITableEmptyState = ({ pictogram, title, description, action }: MITableEmptyStateProps) => (
  <StyledEmptyState>
    {pictogram && <StyledPictogram aria-hidden="true">{pictogram}</StyledPictogram>}
    <Typography
      variant="body1"
      fontWeight={600}
      sx={(theme) => ({ color: theme.colors.neutral.grey[650] })}
    >
      {title}
    </Typography>
    {description && (
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    )}
    {action && <Box sx={{ marginTop: 2 }}>{action}</Box>}
  </StyledEmptyState>
);

export default MITableEmptyState;
