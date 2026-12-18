import { MIPagination, type MIPaginationProps } from '@components/MIPagination';
import { Stack, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { breakpointsChromaticValues } from '@theme';
import { useEffect, useState } from 'react';

const componentMaxWidth = 1280;

type ItemsPerPagePreset = 'default' | 'compact';

type MIPaginationStoryArgs = React.ComponentProps<typeof MIPagination> & {
  showItemsPerPage: boolean;
  itemsPerPagePreset: ItemsPerPagePreset;
  itemsPerPageLimit: number;
};

const itemsPerPageOptionsByPreset: Record<ItemsPerPagePreset, Array<number>> = {
  default: [10, 24, 36],
  compact: [5, 10, 20],
};

const normalizeLimit = (value: number) => Number(value);
const getTotalPages = (totalItems: number, limit: number) =>
  Math.max(1, Math.ceil(totalItems / limit));

// The names of the page buttons are MUI's defaults, in English ("Go to next page", "page 1"):
// a product translates them with getItemAriaLabel, which MIPagination passes to MUI Pagination
const ITEM_LABELS: Partial<Record<string, string>> = {
  first: 'Vai alla prima pagina',
  last: 'Vai all’ultima pagina',
  next: 'Vai alla pagina successiva',
  previous: 'Vai alla pagina precedente',
};

const getItemAriaLabel: MIPaginationProps['getItemAriaLabel'] = (type, page, selected) => {
  if (type === 'page') {
    // The current page has aria-current, which screen readers announce: no "current" in the name
    return selected ? `Pagina ${page}` : `Vai alla pagina ${page}`;
  }
  return ITEM_LABELS[type] ?? '';
};

const meta: Meta<MIPaginationStoryArgs> = {
  title: 'MI Components/MIPagination',
  component: MIPagination,
  tags: ['!dev'],
  parameters: {
    controls: {
      include: ['count', 'page', 'showItemsPerPage', 'itemsPerPagePreset', 'itemsPerPageLimit'],
    },
    chromatic: {
      viewports: breakpointsChromaticValues.filter((resolution) => resolution <= componentMaxWidth),
    },
  },
  args: {
    count: 110,
    page: 1,
    showItemsPerPage: false,
    itemsPerPagePreset: 'default',
    itemsPerPageLimit: 10,
  },
  argTypes: {
    count: {
      control: { type: 'number', min: 1 },
      description: 'Numero totale di pagine.',
      table: {
        category: 'MIPagination',
      },
    },
    page: {
      control: { type: 'number', min: 1 },
      description: 'Pagina corrente in modalità controllata.',
      table: {
        category: 'MIPagination',
      },
    },
    showItemsPerPage: {
      control: { type: 'boolean' },
      description: 'Controllo Storybook: mostra o nasconde il selettore righe per pagina.',
      table: {
        category: 'Storybook controls',
      },
    },
    itemsPerPagePreset: {
      options: ['default', 'compact'],
      control: { type: 'radio' },
      description: 'Controllo Storybook: preset opzioni per il selettore righe per pagina.',
      table: {
        category: 'Storybook controls',
      },
    },
    itemsPerPageLimit: {
      control: { type: 'number', min: 1 },
      description: 'Controllo Storybook: valore selezionato nel selettore righe per pagina.',
      table: {
        category: 'Storybook controls',
      },
    },
    onChange: {
      control: false,
      table: {
        disable: true,
      },
    },
    itemsPerPageOptions: {
      control: false,
      table: {
        disable: true,
      },
    },
  },
  render: function RenderPlayground({
    count,
    page = 1,
    onChange,
    showItemsPerPage,
    itemsPerPagePreset,
    itemsPerPageLimit,
  }) {
    const options = itemsPerPageOptionsByPreset[itemsPerPagePreset];

    const [currentPage, setCurrentPage] = useState(page);
    const [limit, setLimit] = useState(itemsPerPageLimit);

    useEffect(() => {
      setCurrentPage(page);
    }, [page]);

    useEffect(() => {
      setLimit(itemsPerPageLimit);
    }, [itemsPerPageLimit]);

    useEffect(() => {
      if (!options.includes(limit)) {
        setLimit(options[0]);
      }
    }, [options, limit]);

    const handlePageChange: NonNullable<React.ComponentProps<typeof MIPagination>['onChange']> = (
      event,
      nextPage
    ) => {
      setCurrentPage(nextPage);
      onChange?.(event, nextPage);
    };

    return (
      <Stack spacing={2} sx={{ width: '100%', maxWidth: 720 }}>
        <MIPagination
          aria-label="Paginazione dei risultati"
          getItemAriaLabel={getItemAriaLabel}
          count={count}
          page={currentPage}
          onChange={handlePageChange}
          itemsPerPageOptions={
            showItemsPerPage
              ? {
                  options,
                  limit,
                  onLimitChange: (nextLimit) => setLimit(normalizeLimit(nextLimit)),
                  label: 'Righe per pagina',
                }
              : undefined
          }
        />
      </Stack>
    );
  },
};

export default meta;

type Story = StoryObj<MIPaginationStoryArgs>;

export const Playground: Story = {};

export const Default: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: function RenderDefault() {
    const [page, setPage] = useState(1);

    return (
      <MIPagination
        aria-label="Paginazione, esempio predefinito"
        getItemAriaLabel={getItemAriaLabel}
        count={110}
        page={page}
        onChange={(_, nextPage) => setPage(nextPage)}
      />
    );
  },
};

export const WithItemsPerPage: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: function RenderWithItemsPerPage() {
    const totalItems = 240;
    const [page, setPage] = useState(2);
    const [limit, setLimit] = useState(24);
    const totalPages = getTotalPages(totalItems, limit);

    useEffect(() => {
      if (page > totalPages) {
        setPage(totalPages);
      }
    }, [page, totalPages]);

    return (
      <MIPagination
        aria-label="Paginazione, esempio con elementi per pagina"
        getItemAriaLabel={getItemAriaLabel}
        count={totalPages}
        page={page}
        onChange={(_, nextPage) => setPage(nextPage)}
        itemsPerPageOptions={{
          limit,
          onLimitChange: (nextLimit) => setLimit(normalizeLimit(nextLimit)),
        }}
      />
    );
  },
};

export const CompactItemsPerPage: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: function RenderCompactItemsPerPage() {
    const totalItems = 95;
    const [page, setPage] = useState(4);
    const [limit, setLimit] = useState(10);
    const totalPages = getTotalPages(totalItems, limit);

    useEffect(() => {
      if (page > totalPages) {
        setPage(totalPages);
      }
    }, [page, totalPages]);

    return (
      <MIPagination
        aria-label="Paginazione, esempio compatto"
        getItemAriaLabel={getItemAriaLabel}
        count={totalPages}
        page={page}
        onChange={(_, nextPage) => setPage(nextPage)}
        itemsPerPageOptions={{
          options: [5, 10, 20],
          limit,
          onLimitChange: (nextLimit) => setLimit(normalizeLimit(nextLimit)),
          label: 'Righe per pagina',
        }}
      />
    );
  },
};

export const MobileBehavior: Story = {
  parameters: {
    controls: {
      disable: true,
    },
    docs: {
      description: {
        story:
          'Su viewport piccoli il componente mostra solo pagina selezionata e pulsanti di navigazione precedente/successiva.',
      },
    },
  },
  render: function RenderMobileBehavior() {
    const [page, setPage] = useState(5);

    return (
      <Stack spacing={1.5} sx={{ width: '100%', maxWidth: 400 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Verifica questa story anche su viewport mobile in Chromatic.
        </Typography>

        <MIPagination
          aria-label="Paginazione, esempio su mobile"
          getItemAriaLabel={getItemAriaLabel}
          count={10}
          page={page}
          onChange={(_, nextPage) => setPage(nextPage)}
        />
      </Stack>
    );
  },
};
