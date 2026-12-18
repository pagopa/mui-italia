import { MIChip } from '@components/MIChip';
import { Stack } from '@mui/material';
import { Meta, StoryObj } from '@storybook/react-vite';

const ALL_COLORS = [
  'default',
  'warning',
  'error',
  'success',
  'highlight',
  'neutral',
  'info',
] as const;

const handleDelete = () => {
  console.info('You clicked the delete icon.');
};

type MIChipStoryArgs = React.ComponentProps<typeof MIChip> & {
  deletable?: boolean;
};

const meta: Meta<MIChipStoryArgs> = {
  title: 'MI Components/MIChip',
  component: MIChip,
  parameters: {
    layout: 'centered',
    controls: {
      include: [
        'label',
        'color',
        'variant',
        'wrapLabel',
        'aria-label',
        'deleteIconAriaLabel',
        'deletable',
      ],
    },
  },
  args: {
    label: 'Consegnata',
    color: 'default',
    variant: 'filled',
    wrapLabel: false,
    'aria-label': 'Clicca per cancellare',
    deletable: false,
  },
  argTypes: {
    label: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
      description: 'Testo visualizzato all’interno del chip.',
    },
    color: {
      options: ['default', 'warning', 'error', 'success', 'highlight', 'neutral', 'info'],
      control: { type: 'radio' },
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'default' },
      },
      description:
        'Colore semantico del chip. Il valore neutral è l’unico disponibile per la variante deletable.',
    },
    variant: {
      options: ['filled', 'outlined'],
      control: { type: 'radio' },
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'filled' },
      },
      description: 'Variante visiva del chip.',
    },
    wrapLabel: {
      control: { type: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
      description:
        'Se attivo, le etichette lunghe vanno a capo su più righe. Altrimenti restano su una riga e vengono troncate con i puntini di sospensione.',
    },
    'aria-label': {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
      description: "Aria label dell'icona di delete",
      if: { arg: 'enableOnDelete', eq: true },
    },
    deletable: {
      description: 'Attiva/Disattiva il passaggio della funzione onDelete al componente',
      control: 'boolean',
      if: { arg: 'color', eq: 'neutral' },
      table: {
        category: 'Controlli Storybook',
      },
    },
  },
  render: (args) => {
    const {
      deletable,
      color,
      variant,
      label,
      wrapLabel,
      'aria-label': ariaLabel,
      deleteIconAriaLabel,
    } = args;
    if (color === 'neutral' && deletable) {
      return (
        <MIChip
          label={label}
          color="neutral"
          variant="filled"
          wrapLabel={wrapLabel}
          onDelete={() => alert('Cliccato!')}
          aria-label={ariaLabel}
          deleteIconAriaLabel={deleteIconAriaLabel}
        />
      );
    }
    return <MIChip label={label} color={color} variant={variant} wrapLabel={wrapLabel} />;
  },
};

export default meta;

type Story = StoryObj<MIChipStoryArgs>;

const ChipGrid = ({ variant }: { variant: 'filled' | 'outlined' }) => (
  <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
    {ALL_COLORS.map((color) => (
      <MIChip
        key={`${variant}-${color}`}
        label={color.charAt(0).toUpperCase() + color.slice(1)}
        color={color}
        variant={variant}
      />
    ))}
  </Stack>
);

export const Playground: Story = {
  args: {
    label: 'Consegnata',
    color: 'default',
    variant: 'filled',
  },
};

export const FilledVariants: Story = {
  parameters: {
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story: 'Panoramica dei colori disponibili nella variante filled.',
      },
    },
  },
  render: () => <ChipGrid variant="filled" />,
};

export const OutlinedVariants: Story = {
  parameters: {
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story: 'Panoramica dei colori disponibili nella variante outlined.',
      },
    },
  },
  render: () => <ChipGrid variant="outlined" />,
};

export const Deletable: Story = {
  args: {
    label: 'Filtro attivo',
    color: 'neutral',
    deletable: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Variante deletable utile per filtri, selezioni o elementi rimovibili. In questo caso è consigliato curare l’aria-label dell’azione di rimozione.',
      },
    },
  },
};

const LONG_LABEL = 'Pratica in attesa di verifica da parte dell’ente competente';
const UNBROKEN_LABEL = 'Codiceidentificativopraticamoltolungosenzaspazi';

const LongLabelGroup = ({ wrapLabel }: { wrapLabel: boolean }) => (
  <Stack spacing={1} sx={{ width: 240, alignItems: 'flex-start' }}>
    <MIChip label={LONG_LABEL} color="highlight" wrapLabel={wrapLabel} />
    <MIChip label={UNBROKEN_LABEL} color="info" wrapLabel={wrapLabel} />
    <MIChip
      label="Filtro attivo con un’etichetta molto lunga"
      color="neutral"
      wrapLabel={wrapLabel}
      onDelete={handleDelete}
      aria-label="Rimuovi filtro"
    />
  </Stack>
);

export const LongLabel: Story = {
  parameters: {
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story:
          'Di default le etichette lunghe restano su una riga e vengono troncate. Con wrapLabel vanno a capo all’interno del contenitore.',
      },
    },
  },
  render: () => (
    <Stack direction="row" spacing={4} sx={{ alignItems: 'flex-start' }}>
      <LongLabelGroup wrapLabel={false} />
      <LongLabelGroup wrapLabel />
    </Stack>
  ),
};

export const Accessibility: Story = {
  args: {
    label: 'Stato pratica: Consegnata',
    color: 'neutral',
    onDelete: handleDelete,
    'aria-label': 'Rimuovi filtro Stato pratica: Consegnata',
  },
  parameters: {
    docs: {
      description: {
        story: 'Esempio con labeling accessibile esplicito per la funzione di rimozione del chip.',
      },
    },
  },
};
