import { Box, RadioGroup, useMediaQuery, useTheme } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import { useState } from 'react';

import { MIButton } from '@components/MIButton';
import { MIDrawer } from '@components/MIDrawer';
import { MIRadio } from '@components/MIRadio';
import { MITable, type MITableColumn } from '@components/MITable';

type SortDirection = 'asc' | 'desc';

const sortLabels: Record<SortDirection, string> = {
  asc: 'ID, ascending',
  desc: 'ID, descending',
};

// Text is compared with a collator, so "comune" and "Comune" sort together and "10" comes after "9".
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

type CardsWithSortDrawerExampleProps<T extends { id: string }> = {
  columns: Array<MITableColumn<T>>;
  actionColumns: Array<MITableColumn<T>>;
  rows: Array<T>;
};

/**
 * Example for the MITable docs: cards below the md breakpoint, sorted with a "Sort" button and a
 * drawer, since cards have no headers to activate. The table headers sort the same data.
 */
export const CardsWithSortDrawerExample = <T extends { id: string }>({
  columns,
  actionColumns,
  rows,
}: CardsWithSortDrawerExampleProps<T>) => {
  const theme = useTheme();
  // Same breakpoint as mobileBreakpoint
  const showsCards = useMediaQuery(theme.breakpoints.down('md'));
  const [direction, setDirection] = useState<SortDirection>('asc');
  const [draft, setDraft] = useState<SortDirection>('asc');
  const [open, setOpen] = useState(false);
  const [pendingAnnouncement, setPendingAnnouncement] = useState('');
  const [announcement, setAnnouncement] = useState('');

  const sortedRows = [...rows].sort((a, b) =>
    direction === 'asc' ? collator.compare(a.id, b.id) : collator.compare(b.id, a.id)
  );
  const sortableColumns = columns.map((column) =>
    column.id === 'id'
      ? {
          ...column,
          sortable: true,
          sortDirection: direction,
          onSort: () => setDirection(direction === 'asc' ? 'desc' : 'asc'),
        }
      : column
  );

  const openDrawer = () => {
    setDraft(direction);
    // Emptied while the drawer is open, so the same message is announced again after closing
    setAnnouncement('');
    setOpen(true);
  };
  const applySort = () => {
    setDirection(draft);
    setPendingAnnouncement(`Sorted by ${sortLabels[draft]}`);
    setOpen(false);
  };

  // Full-width block wrapper: the Storybook decorator is a flex row and would put the button beside
  // the table
  return (
    <Box sx={{ width: '100%' }}>
      {showsCards && (
        <MIButton variant="outlined" onClick={openDrawer} sx={{ marginBottom: 2 }}>
          Sort
          {/* The current order is shown only in the drawer: screen readers hear it here too */}
          <Box component="span" sx={visuallyHidden}>
            : {sortLabels[direction]}
          </Box>
        </MIButton>
      )}
      <MIDrawer
        open={open}
        // X, Esc and backdrop close without applying the choice
        onClose={() => setOpen(false)}
        // The page live region is hidden while the drawer is open: announce once it is closed
        onTransitionExited={() => {
          setAnnouncement(pendingAnnouncement);
          setPendingAnnouncement('');
        }}
        title="Sort"
        actions={<MIButton onClick={applySort}>Sort</MIButton>}
      >
        <RadioGroup
          aria-label="Sort by"
          name="transactions-sort"
          value={draft}
          onChange={(_, value) => setDraft(value as SortDirection)}
        >
          <MIRadio value="asc" label={sortLabels.asc} />
          <MIRadio value="desc" label={sortLabels.desc} />
        </RadioGroup>
      </MIDrawer>
      <MITable
        columns={[...sortableColumns, ...actionColumns]}
        rows={sortedRows}
        getRowId={(row) => row.id}
        mobileBreakpoint="md"
        desktopTableProps={{ 'aria-label': 'Transactions' }}
        mobileTableProps={{ 'aria-label': 'Transactions' }}
      />
      <Box role="status" sx={visuallyHidden}>
        {announcement}
      </Box>
    </Box>
  );
};
