import {
  AccountBalance as AccountBalanceIcon,
  LocationOn as LocationOnIcon,
  MyLocation as MyLocationIcon,
} from '@mui/icons-material';
import { Box, type Theme, Typography } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import { MIChip } from '@components/MIChip';
import {
  MISingleDropdownItem,
  type MISingleDropdownItemProps,
} from '@components/MISingleDropdownItem';
import { breakpointsChromaticValues } from '@theme';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

const componentMaxWidth = 400;

type LeftContent = 'location' | 'institution' | 'none';

type MISingleDropdownItemStoryArgs = MISingleDropdownItemProps & {
  label: string;
  description: string;
  leftContent: LeftContent;
  showDescription: boolean;
  showChip: boolean;
};

// The component is an option: outside MISelect it goes in a listbox, with role="option" and
// aria-selected, as MISelect does (a menuitem outside a menu fails axe aria-required-parent)
const Listbox = ({ children, multiple = false }: { children: ReactNode; multiple?: boolean }) => (
  <Box
    component="ul"
    role="listbox"
    aria-label="Enti disponibili"
    aria-multiselectable={multiple || undefined}
    sx={{ listStyle: 'none', m: 0, p: 0, width: 272 }}
  >
    {children}
  </Box>
);

// A full stop read only by screen readers: a pause between the texts of an option
const Pause = () => (
  <Box component="span" sx={visuallyHidden}>
    .{' '}
  </Box>
);

const descriptionSx = (theme: Theme) => ({
  color: theme.palette.text.secondary,
  fontSize: theme.typography.pxToRem(14),
  fontWeight: theme.typography.fontWeightRegular,
  lineHeight: theme.typography.pxToRem(20),
  overflowWrap: 'anywhere' as const,
});

const createCentralContent = (
  label: string,
  description: string,
  showDescription: boolean
): ReactNode => (
  <>
    {label}
    {showDescription && description.length > 0 && (
      <>
        <Pause />
        <Typography component="span" sx={descriptionSx}>
          {description}
        </Typography>
      </>
    )}
  </>
);

const createLeftContent = (leftContent: LeftContent): ReactNode => {
  if (leftContent === 'location') {
    return (
      <LocationOnIcon
        sx={(theme) => ({
          color: theme.colors.neutral.grey[300],
          fontSize: 16,
        })}
      />
    );
  }

  if (leftContent === 'institution') {
    return (
      <Box
        component="span"
        sx={(theme) => ({
          alignItems: 'center',
          backgroundColor: theme.colors.neutral.grey[50],
          borderRadius: 1,
          color: theme.colors.neutral.grey[300],
          display: 'inline-flex',
          height: 32,
          justifyContent: 'center',
          width: 32,
        })}
      >
        <AccountBalanceIcon fontSize="small" />
      </Box>
    );
  }

  return undefined;
};

// The slots are <span>: chips render as <span> too, and a pause separates them from the text
const warningChip = (
  <>
    <Pause />
    <MIChip label="Da verificare" color="warning" component="span" />
  </>
);

const meta: Meta<MISingleDropdownItemStoryArgs> = {
  title: 'MI Components/MISingleDropdownItem',
  component: MISingleDropdownItem,
  tags: ['!dev'],
  args: {
    value: 'roma',
    centralSlot: null,
    label: 'Comune di Roma',
    description: 'Amministrazione comunale',
    leftContent: 'location',
    showDescription: true,
    showChip: true,
    selected: false,
    multiple: false,
    disabled: false,
  },
  argTypes: {
    value: {
      control: 'text',
      description: 'Valore associato all’opzione di MISelect.',
    },
    label: {
      control: 'text',
      description: 'Testo principale mostrato nello slot centrale.',
    },
    description: {
      control: 'text',
      description: 'Descrizione secondaria mostrata nello slot centrale.',
    },
    leftContent: {
      options: ['location', 'institution', 'none'],
      control: 'radio',
      description: 'Contenuto visuale mostrato a sinistra.',
    },
    showDescription: {
      control: 'boolean',
      description: 'Controllo Storybook: mostra o nasconde la descrizione.',
    },
    showChip: {
      control: 'boolean',
      description: 'Controllo Storybook: mostra o nasconde il chip di stato.',
    },
    multiple: {
      control: 'boolean',
      description:
        'Selezione multipla: riquadro pieno o vuoto su ogni opzione invece della spunta sulla selezionata. Dentro MISelect arriva da MISelect.',
    },
    selected: {
      control: 'boolean',
      description: 'Applica lo stato selezionato supportato dal componente.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabilita l’opzione.',
    },
    centralSlot: {
      control: false,
      table: { disable: true },
    },
    leftSlot: {
      control: false,
      table: { disable: true },
    },
    rightSlot: {
      control: false,
      table: { disable: true },
    },
    sx: {
      control: false,
      table: { disable: true },
    },
  },
  parameters: {
    controls: {
      include: [
        'label',
        'value',
        'description',
        'leftContent',
        'showDescription',
        'showChip',
        'selected',
        'multiple',
        'disabled',
      ],
    },
    chromatic: {
      viewports: breakpointsChromaticValues.filter((resolution) => resolution <= componentMaxWidth),
    },
  },
  render: ({
    value,
    label,
    description,
    leftContent,
    showDescription,
    showChip,
    selected,
    multiple,
    disabled,
  }) => (
    <Listbox multiple={multiple}>
      <MISingleDropdownItem
        value={value}
        role="option"
        aria-selected={Boolean(selected)}
        centralSlot={createCentralContent(label, description, showDescription)}
        leftSlot={createLeftContent(leftContent)}
        rightSlot={showChip ? warningChip : undefined}
        selected={selected}
        multiple={multiple}
        disabled={disabled}
      />
    </Listbox>
  ),
};

export default meta;

type Story = StoryObj<MISingleDropdownItemStoryArgs>;

export const Playground: Story = {};

export const Default: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <Listbox>
      <MISingleDropdownItem
        value="roma"
        role="option"
        aria-selected={false}
        centralSlot={
          <>
            <Typography component="span" variant="subtitle1">
              Comune di Roma
            </Typography>
            <Pause />
            <Typography component="span" sx={descriptionSx}>
              Amministrazione comunale
            </Typography>
          </>
        }
        leftSlot={
          <LocationOnIcon
            sx={(theme) => ({
              alignSelf: 'flex-start',
              color: theme.colors.neutral.grey[300],
              fontSize: 16,
            })}
          />
        }
        rightSlot={warningChip}
      />
    </Listbox>
  ),
};

export const Product: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <Listbox>
      <MISingleDropdownItem
        value="pagopa"
        role="option"
        aria-selected={false}
        centralSlot={createCentralContent('PagoPA', 'Servizi di pagamento', true)}
        leftSlot={createLeftContent('institution')}
        rightSlot={warningChip}
      />
    </Listbox>
  ),
};

export const CallToActionAppearance: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <Listbox>
      <MISingleDropdownItem
        value="location"
        role="option"
        aria-selected={false}
        centralSlot={
          <Typography
            component="span"
            sx={(theme) => ({
              color: theme.colors.blue[500],
              fontSize: theme.typography.pxToRem(16),
              fontWeight: theme.typography.fontWeightMedium,
              lineHeight: theme.typography.pxToRem(22),
            })}
          >
            Vai alla posizione
          </Typography>
        }
        rightSlot={
          <MyLocationIcon
            aria-hidden="true"
            sx={(theme) => ({
              color: theme.colors.blue[500],
              fontSize: 24,
            })}
          />
        }
      />
    </Listbox>
  ),
};

export const Selected: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <Listbox multiple>
      <MISingleDropdownItem
        value="roma"
        role="option"
        aria-selected
        multiple
        centralSlot={
          <>
            Comune di Roma
            <Pause />
            <Typography component="span" sx={descriptionSx}>
              Amministrazione comunale
            </Typography>
            <Pause />
            <MIChip
              label="Da verificare"
              color="warning"
              component="span"
              sx={{ alignSelf: 'flex-start' }}
            />
          </>
        }
        leftSlot={createLeftContent('location')}
        selected
        sx={{ alignItems: 'flex-start' }}
      />
    </Listbox>
  ),
};

export const SelectedSingle: Story = {
  name: 'Selected (selezione singola)',
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <Listbox>
      <MISingleDropdownItem
        value="roma"
        role="option"
        aria-selected
        centralSlot={createCentralContent('Comune di Roma', 'Amministrazione comunale', true)}
        leftSlot={createLeftContent('location')}
        selected
      />
    </Listbox>
  ),
};

export const SecondLevel: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <Listbox multiple>
      <MISingleDropdownItem
        value="services"
        role="option"
        aria-selected
        multiple
        centralSlot={
          <>
            Servizi digitali
            <Pause />
            <Typography component="span" sx={descriptionSx}>
              Servizi per il cittadino
            </Typography>
            <Pause />
            <MIChip
              label="Da verificare"
              color="warning"
              component="span"
              sx={{ alignSelf: 'flex-start' }}
            />
          </>
        }
        selected
        sx={{ alignItems: 'flex-start', paddingLeft: 6 }}
      />
    </Listbox>
  ),
};

export const Minimal: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <Listbox>
      <MISingleDropdownItem
        value="roma"
        role="option"
        aria-selected={false}
        centralSlot="Comune di Roma"
      />
    </Listbox>
  ),
};

export const Disabled: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <Listbox>
      <MISingleDropdownItem
        value="roma"
        role="option"
        aria-selected={false}
        centralSlot={createCentralContent('Comune di Roma', 'Amministrazione comunale', true)}
        leftSlot={createLeftContent('location')}
        rightSlot={warningChip}
        disabled
      />
    </Listbox>
  ),
};
