import { MoreVert as MoreVertIcon } from '@mui/icons-material';
import { IconButton, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { breakpointsChromaticValues } from '@theme';
import { useState } from 'react';
import type { ChangeEvent, ComponentType } from 'react';

import { MIButton } from '@components/MIButton';
import { MITable, type MITableColumn } from '@components/MITable';

import { MIChip } from '@components/MIChip';

type TableRow = {
  id: string;
  category: string;
  date: string;
  name: string;
  value: string;
  status: string;
};

const rows: Array<TableRow> = Array.from({ length: 10 }, (_, index) => ({
  id: `01234${56 + index}`,
  category: 'Label',
  date: '31/12/2028',
  name: 'Name',
  value: 'Cell',
  status: 'Default',
}));

const columns: Array<MITableColumn<TableRow>> = [
  {
    id: 'id',
    header: 'ID',
    sortable: true,
    sortDirection: 'asc',
    renderCell: (row) => (
      <Typography variant="monospaced" component="span">
        {row.id}
      </Typography>
    ),
  },
  {
    id: 'category',
    header: 'Category',
    renderCell: (row) => row.category,
  },
  {
    id: 'date',
    header: 'Date', 
    renderCell: (row) => row.date,
  },
  {
    id: 'name',
    header: 'Name',
    renderCell: (row) => row.name,
  },
  {
    id: 'value',
    header: 'Value',
    renderCell: (row) => row.value,
  },
  {
    id: 'status',
    header: 'Status',
    renderCell: (row) => <MIChip label={row.status} />,
  },
];

const actionColumns: Array<MITableColumn<TableRow>> = [
  {
    id: 'action',
    header: '',
    isAction: true,
    renderCell: () => <MIButton variant="text">Action</MIButton>,
  },
  {
    id: 'context-action',
    header: '',
    isAction: true,
    renderCell: () => (
      <IconButton aria-label="Open row actions">
        <MoreVertIcon />
      </IconButton>
    ),
  },
];

const componentMaxWidth = 1280;

type MITableStoryArgs = {
  showPagination: boolean;
  isLoading: boolean;
};

const meta: Meta<MITableStoryArgs> = {
  title: 'MI Components/MITable',
  component: MITable as unknown as ComponentType<MITableStoryArgs>,
  tags: ['!dev'],
  parameters: {
    layout: 'padded',
    theme: 'next',
    chromatic: {
      viewports: breakpointsChromaticValues.filter((resolution) => resolution <= componentMaxWidth),
    },
  },
  argTypes: {
    isLoading: {
      control: { type: 'boolean' },
      description: 'Sostituisce i dati e le azioni con 10 righe skeleton.',
      table: {
        category: 'Component props',
        defaultValue: { summary: 'false' },
      },
    },
    showPagination: {
      control: { type: 'boolean' },
      description: 'Abilita la paginazione.',
      table: {
        category: 'Storybook controls',
      },
    },
  },
};

export default meta;

type Story = StoryObj<MITableStoryArgs>;

export const Playground: Story = {
  args: {
    showPagination: true,
    isLoading: false,
  },
  parameters: {
    controls: {
      include: ['showPagination', 'isLoading'],
    },
  },
  render: function RenderPlayground({ showPagination, isLoading }) {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const selectedActionColumns = actionColumns;

    const tableColumns = [...columns, ...selectedActionColumns];

    const pagination = showPagination
      ? {
          page,
          count: 101,
          onChange: (_: ChangeEvent<unknown>, nextPage: number) => setPage(nextPage),
          itemsPerPageOptions: {
            options: [10, 24, 36],
            limit,
            onLimitChange: (nextLimit: number) => setLimit(nextLimit),
          },
        }
      : undefined;

    return (
      <MITable
        columns={tableColumns}
        rows={rows}
        isLoading={isLoading}
        getRowId={(row) => row.id}
        pagination={pagination}
      />
    );
  },
};

type Payment = {
  id: string;
  payee: string;
  dueDate: string;
  amount: number;
};

const payments: Array<Payment> = [
  { id: '302001', payee: 'Comune di Milano', dueDate: '2029-03-15', amount: 120.5 },
  { id: '302002', payee: 'ACI', dueDate: '2029-01-31', amount: 76 },
  { id: '302003', payee: 'Agenzia delle Entrate', dueDate: '2029-06-30', amount: 1450.2 },
  { id: '302004', payee: 'Comune di Bari', dueDate: '2029-02-28', amount: 38.9 },
];

type SortKey = 'payee' | 'dueDate' | 'amount';

// Text is compared with a collator, so "comune" and "Comune" sort together and "10" comes after "9".
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export const Sorting: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: function RenderSorting() {
    const [sort, setSort] = useState<{ key: SortKey; direction: 'asc' | 'desc' }>({
      key: 'dueDate',
      direction: 'asc',
    });

    const sortedPayments = [...payments].sort((a, b) => {
      const order =
        sort.key === 'amount' ? a.amount - b.amount : collator.compare(a[sort.key], b[sort.key]);
      return sort.direction === 'asc' ? order : -order;
    });

    // A new column starts ascending; the sorted column switches direction.
    const sortableColumn = (key: SortKey) => ({
      sortable: true,
      sortDirection: sort.key === key ? sort.direction : undefined,
      onSort: () =>
        setSort((current) => ({
          key,
          direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
        })),
    });

    const paymentColumns: Array<MITableColumn<Payment>> = [
      { id: 'payee', header: 'Payee', renderCell: (row) => row.payee, ...sortableColumn('payee') },
      {
        id: 'dueDate',
        header: 'Due date',
        renderCell: (row) => row.dueDate,
        ...sortableColumn('dueDate'),
      },
      {
        id: 'amount',
        header: 'Amount',
        align: 'right',
        renderCell: (row) => `${row.amount.toFixed(2)} €`,
        ...sortableColumn('amount'),
      },
    ];

    return (
      <MITable
        columns={paymentColumns}
        rows={sortedPayments}
        getRowId={(row) => row.id}
        desktopTableProps={{ 'aria-label': 'Payments' }}
        mobileTableProps={{ 'aria-label': 'Payments' }}
      />
    );
  },
};

export const Loading: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: () => (
    <MITable
      columns={[...columns, ...actionColumns]}
      rows={[]}
      isLoading
      desktopTableProps={{ 'aria-label': 'Transactions' }}
      mobileTableProps={{ 'aria-label': 'Transactions' }}
    />
  ),
};

export const WithoutActions: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: () => <MITable columns={columns} rows={rows} getRowId={(row) => row.id} />,
};

export const WithoutPagination: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: () => (
    <MITable columns={[...columns, ...actionColumns]} rows={rows} getRowId={(row) => row.id} />
  ),
};
