import { MISelect } from '@components/MISelect';
import { MISingleDropdownItem } from '@components/MISingleDropdownItem';
import {
  AccountBalance as AccountBalanceIcon,
  LocationOn as LocationOnIcon,
} from '@mui/icons-material';
import { visuallyHidden } from '@mui/utils';
import { Box, InputAdornment, MenuItem, Stack, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';
import { breakpointsChromaticValues } from '@theme';

type MISelectStoryArgs = React.ComponentProps<typeof MISelect> & {
  labelText: string;
  selectedValue: string;
  selectedValues: Array<string>;
};

const BASIC_OPTIONS = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
  { value: '3', label: 'Option 3' },
];

const STATUS_OPTIONS = [
  { value: 'all', label: 'Tutti gli stati' },
  { value: 'delivered', label: 'Consegnata' },
  { value: 'deposited', label: 'Depositata' },
  { value: 'forwarding', label: 'In inoltro' },
];

const ORGANIZATION_OPTIONS = [
  {
    value: 'direzione-mobilita',
    label: 'Direzione Mobilità',
    description: 'Comune di Milano',
  },
  {
    value: 'ufficio-permessi-ztl',
    label: 'Ufficio permessi ZTL - Direzione Mobilità',
    description: 'Ente Parent',
  },
  {
    value: 'uo-aoo',
    label: 'UO - AOO',
    description: 'Ente Parent',
  },
  { value: 'pagopa', label: 'PagoPA S.p.A.' },
  { value: 'regione-lombardia', label: 'Regione Lombardia' },
];

const meta: Meta<MISelectStoryArgs> = {
  title: 'MI Components/MISelect',
  component: MISelect,
  tags: ['!dev'],
  parameters: {
    layout: 'centered',
    controls: {
      include: [
        'labelText',
        'helperText',
        'selectedValue',
        'selectedValues',
        'multiple',
        'showSelectionCountOnly',
        'disabled',
        'error',
        'required',
        'name',
        'open',
      ],
    },
  },
  args: {
    labelText: 'Seleziona un valore',
    helperText: '',
    selectedValue: '2',
    selectedValues: ['1'],
    multiple: false,
    showSelectionCountOnly: false,
    disabled: false,
    error: false,
    required: false,
    name: 'example-select',
    open: false,
  },
  argTypes: {
    labelText: {
      control: { type: 'text' },
      description: 'Controllo Storybook: testo usato per InputLabel e prop label.',
      table: {
        category: 'Storybook controls',
      },
    },
    helperText: {
      control: { type: 'text' },
      description: 'Testo di supporto gestito e associato al campo da MISelect.',
      table: {
        category: 'MISelect',
      },
    },
    selectedValue: {
      control: { type: 'text' },
      description: 'Controllo Storybook: valore selezionato in modalità singola.',
      if: { arg: 'multiple', eq: false },
      table: {
        category: 'Storybook controls',
      },
    },
    selectedValues: {
      control: { type: 'object' },
      description: 'Controllo Storybook: valori selezionati in modalità multipla.',
      if: { arg: 'multiple', eq: true },
      table: {
        category: 'Storybook controls',
      },
    },
    multiple: {
      control: { type: 'boolean' },
      description: 'Abilita la selezione multipla.',
      table: {
        category: 'MISelect',
      },
    },
    showSelectionCountOnly: {
      control: { type: 'boolean' },
      description:
        'Con due o più valori scelti mostra una sola chip con il numero al posto di una chip per valore.',
      if: { arg: 'multiple', eq: true },
      table: {
        category: 'MISelect',
      },
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabilita l interazione del campo.',
      table: {
        category: 'MISelect',
      },
    },
    error: {
      control: { type: 'boolean' },
      description: 'Abilita lo stato di errore.',
      table: {
        category: 'MISelect',
      },
    },
    required: {
      control: { type: 'boolean' },
      description: 'Imposta il campo come obbligatorio.',
      table: {
        category: 'MISelect',
      },
    },
    name: {
      control: { type: 'text' },
      description: 'Nome inoltrato all’input nativo nascosto.',
      table: {
        category: 'MISelect',
      },
    },
    open: {
      control: { type: 'boolean' },
      description: 'Controlla programmaticamente l apertura del menu.',
      table: {
        category: 'MISelect',
      },
    },
    onChange: {
      control: false,
      table: {
        type: { summary: 'SelectProps["onChange"]' },
      },
    },
    getChipDeleteAriaLabel: {
      control: false,
      description:
        'Nome accessibile del pulsante che rimuove ciascun chip. Riceve l’opzione intera, non solo la label.',
      table: {
        category: 'MISelect',
        type: { summary: '(option: MISelectOption) => string' },
      },
    },
    getSelectionCountLabel: {
      control: false,
      description:
        'Testo letto dallo screen reader per la chip del contatore (predefinito «N selected»): da tradurre.',
      table: {
        category: 'MISelect',
        type: { summary: '(count: number) => string' },
      },
    },
    getSelectionCountDeleteAriaLabel: {
      control: false,
      description:
        'Nome accessibile della X che toglie tutti i valori dalla chip del contatore (predefinito «Delete»): da tradurre.',
      table: {
        category: 'MISelect',
        type: { summary: '(count: number) => string' },
      },
    },
    options: {
      control: false,
      table: {
        type: { summary: 'ReadonlyArray<MISelectOption>' },
      },
    },
    renderOptions: {
      control: false,
      description: 'Personalizza il componente di ogni opzione; il default e MISelectItem.',
    },
    label: {
      control: false,
    },
    labelId: {
      control: false,
    },
  },
  render: function RenderPlayground(args) {
    const {
      labelText,
      helperText,
      selectedValue,
      selectedValues,
      multiple,
      showSelectionCountOnly,
      disabled,
      error,
      required,
      name,
      open,
    } = args;

    const [single, setSingle] = useState(selectedValue);
    const [multipleValues, setMultipleValues] = useState<Array<string>>(selectedValues);
    const [isOpen, setIsOpen] = useState(open);

    useEffect(() => {
      setSingle(selectedValue);
    }, [selectedValue]);

    useEffect(() => {
      setMultipleValues(Array.isArray(selectedValues) ? selectedValues : []);
    }, [selectedValues]);

    useEffect(() => {
      setIsOpen(open);
    }, [open]);

    // Guards against a stale/mismatched value shape while the multiple arg is toggling.
    const value = multiple
      ? Array.isArray(multipleValues)
        ? multipleValues
        : []
      : Array.isArray(single)
        ? ''
        : single;

    return (
      <MISelect
        fullWidth
        options={BASIC_OPTIONS}
        label={labelText}
        multiple={multiple}
        showSelectionCountOnly={showSelectionCountOnly}
        disabled={disabled}
        error={error}
        required={required}
        name={name}
        open={isOpen}
        onOpen={() => setIsOpen(true)}
        onClose={() => setIsOpen(false)}
        value={value}
        onChange={(event) => {
          if (multiple) {
            const next = event.target.value;
            setMultipleValues(Array.isArray(next) ? next : [next]);
            return;
          }
          setSingle(event.target.value as string);
        }}
        helperText={helperText}
      />
    );
  },
};

export default meta;

type Story = StoryObj<MISelectStoryArgs>;

export const Playground: Story = {};

export const States: Story = {
  parameters: {
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story: 'Panoramica degli stati principali: default, error e disabled.',
      },
    },
  },
  render: () => (
    <Stack spacing={3} sx={{ minWidth: 320 }}>
      <MISelect
        fullWidth
        options={BASIC_OPTIONS}
        label="Default"
        value="2"
        onChange={() => console.log('Default select changed')}
      />

      <Box>
        <MISelect
          fullWidth
          options={BASIC_OPTIONS}
          label="Errore"
          value=""
          onChange={() => undefined}
          error
          helperText="Selezione non valida"
        />
      </Box>

      <MISelect
        fullWidth
        options={BASIC_OPTIONS}
        label="Disabilitato"
        value="1"
        onChange={() => undefined}
        disabled
      />
    </Stack>
  ),
};

// Recommended validation: the error appears only after an interaction (menu closed without a
// choice, or a form submit), not on page load. Closing the menu moves the focus back to the
// field, which is read with its error, so no live region announcement is needed.
const ErrorAfterInteractionExample = () => {
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  // onChange runs before onClose when an option is chosen: the ref already has the new value
  const valueRef = useRef('');
  const error = touched && value === '';

  return (
    <Box sx={{ width: '100%', maxWidth: 480 }}>
      <MISelect
        fullWidth
        required
        label="Stato della notifica"
        options={STATUS_OPTIONS}
        value={value}
        error={error}
        helperText={error ? 'Scegli uno stato' : undefined}
        onChange={(event) => {
          valueRef.current = event.target.value as string;
          setValue(valueRef.current);
        }}
        onClose={() => setTouched(valueRef.current === '')}
      />
    </Box>
  );
};

export const ErrorAfterInteraction: Story = {
  name: 'Errore dopo l’interazione',
  parameters: {
    layout: 'padded',
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story:
          'Campo obbligatorio che mostra l’errore solo dopo l’interazione: apri il menu e chiudilo senza scegliere (Esc o clic fuori). Il combobox ha aria-required="true" e aria-invalid="false" finché l’errore non è mostrato; chiuso il menu, il focus torna sul campo, che viene letto con il messaggio di errore.',
      },
    },
  },
  render: () => <ErrorAfterInteractionExample />,
};

const WidthExample = () => {
  const [empty, setEmpty] = useState('');
  const [organization, setOrganization] = useState('ufficio-permessi-ztl');

  return (
    <Box sx={{ width: '100%', maxWidth: 480, outline: '1px dashed', outlineOffset: 4 }}>
      <Stack spacing={3}>
        {/* In a block container: in a column Stack the field would stretch, as MUI TextField */}
        <Box>
          <MISelect
            label="Senza fullWidth"
            options={STATUS_OPTIONS}
            value={empty}
            onChange={(event) => setEmpty(event.target.value as string)}
          />
        </Box>
        <MISelect
          fullWidth
          label="Con fullWidth"
          options={STATUS_OPTIONS}
          value={empty}
          onChange={(event) => setEmpty(event.target.value as string)}
        />
        <MISelect
          fullWidth
          label="Ente"
          options={ORGANIZATION_OPTIONS.map(({ value, label }) => ({ value, label }))}
          value={organization}
          onChange={(event) => setOrganization(event.target.value as string)}
        />
      </Stack>
    </Box>
  );
};

export const Width: Story = {
  name: 'Larghezza',
  parameters: {
    layout: 'padded',
    controls: { hideNoControlsWarning: true },
    chromatic: { viewports: breakpointsChromaticValues },
    docs: {
      description: {
        story:
          'Il bordo tratteggiato è lo spazio disponibile (al massimo 480px). Senza fullWidth, in un contenitore a blocco, il campo è largo almeno 272px, o tutto lo spazio disponibile se è meno; in uno Stack verticale si allarga, come il TextField di MUI. Con fullWidth occupa tutto lo spazio. Il menu è largo almeno quanto il campo e le opzioni lunghe vanno a capo.',
      },
    },
  },
  render: () => <WidthExample />,
};

export const SingleAndMultiple: Story = {
  parameters: {
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story:
          'Confronto tra selezione singola e multipla. Nel menu, la selezione singola segna l’opzione scelta con una spunta, la multipla ha un riquadro pieno o vuoto su ogni opzione. In modalità multipla, i valori selezionati vengono mostrati come MIChip.',
      },
    },
  },
  render: function RenderSingleAndMultiple() {
    const [singleValue, setSingleValue] = useState<unknown>('delivered');
    const [multipleValue, setMultipleValue] = useState<unknown>(['delivered', 'deposited']);

    return (
      <Stack spacing={3} sx={{ minWidth: 320 }}>
        <MISelect
          fullWidth
          label="Selezione singola"
          options={STATUS_OPTIONS}
          value={singleValue}
          onChange={(event) => setSingleValue(event.target.value)}
        />

        <MISelect
          fullWidth
          label="Selezione multipla"
          options={STATUS_OPTIONS}
          multiple
          value={multipleValue}
          onChange={(event) => setMultipleValue(event.target.value)}
          // Translated name of each chip's remove button; the default is "Delete"
          getChipDeleteAriaLabel={(option) => `Rimuovi ${String(option.label)}`}
        />
      </Stack>
    );
  },
};

export const SelectedValuesDisplay: Story = {
  name: 'Valori scelti',
  parameters: {
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story:
          'Due modi di mostrare i valori scelti, a scelta del prodotto, come nell’Autocomplete. Predefinito: una chip per valore, e il campo cresce in altezza quando non stanno su una riga. Con showSelectionCountOnly: da due valori in su una sola chip con il numero, e il campo resta alto 48px; lo screen reader legge il testo di getSelectionCountLabel.',
      },
    },
  },
  render: function RenderSelectedValuesDisplay() {
    const [chipsValue, setChipsValue] = useState<unknown>(STATUS_OPTIONS.map(({ value }) => value));
    const [countValue, setCountValue] = useState<unknown>(STATUS_OPTIONS.map(({ value }) => value));

    return (
      <Stack spacing={3} sx={{ width: '100%', maxWidth: 360 }}>
        <MISelect
          fullWidth
          label="Una chip per valore"
          options={STATUS_OPTIONS}
          multiple
          value={chipsValue}
          onChange={(event) => setChipsValue(event.target.value)}
          getChipDeleteAriaLabel={(option) => `Rimuovi ${String(option.label)}`}
        />
        <MISelect
          fullWidth
          label="Contatore"
          options={STATUS_OPTIONS}
          multiple
          showSelectionCountOnly
          value={countValue}
          onChange={(event) => setCountValue(event.target.value)}
          getChipDeleteAriaLabel={(option) => `Rimuovi ${String(option.label)}`}
          getSelectionCountLabel={(count) => `${count} stati selezionati`}
          getSelectionCountDeleteAriaLabel={(count) => `Rimuovi i ${count} stati selezionati`}
        />
      </Stack>
    );
  },
};

export const CustomOptions: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'renderOptions sostituisce MISelectItem con un componente personalizzato. Il componente deve inoltrare ref e props MUI e ricevere value, disabled e il contenuto dell’opzione.',
      },
    },
  },
  render: function RenderCustomOptions() {
    const [value, setValue] = useState<unknown>('delivered');

    return (
      <MISelect
        fullWidth
        label="Stato della notifica"
        options={STATUS_OPTIONS}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        renderOptions={(option) => (
          <MenuItem value={option.value} disabled={option.disabled}>
            <LocationOnIcon aria-hidden="true" fontSize="small" sx={{ mr: 1 }} />
            {option.label}
          </MenuItem>
        )}
      />
    );
  },
};

export const WithSingleDropdownItems: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Menu multi-selezione di enti composto con MISingleDropdownItem: il riquadro pieno o vuoto su ogni opzione lo disegna il componente. Nel campo, con showSelectionCountOnly, da due enti in su una sola chip con il numero.',
      },
    },
  },
  render: function RenderWithSingleDropdownItems() {
    const [selectedValues, setSelectedValues] = useState<Array<string>>([
      'direzione-mobilita',
      'ufficio-permessi-ztl',
      'uo-aoo',
    ]);

    return (
      <MISelect
        label="Cerca per erogatore"
        multiple
        options={ORGANIZATION_OPTIONS}
        value={selectedValues}
        onChange={(event) => {
          const nextValue = event.target.value;
          setSelectedValues(Array.isArray(nextValue) ? nextValue.map(String) : [String(nextValue)]);
        }}
        // Counter, as in the Autocomplete: from two values one chip with the number; screen
        // readers read the translated text
        showSelectionCountOnly
        getSelectionCountLabel={(count) => `${count} enti selezionati`}
        getSelectionCountDeleteAriaLabel={(count) => `Rimuovi i ${count} enti selezionati`}
        renderOptions={(option) => {
          const organization = ORGANIZATION_OPTIONS.find((item) => item.value === option.value);

          return (
            <MISingleDropdownItem
              value={option.value}
              centralSlot={
                <>
                  <Typography
                    component="span"
                    variant="subtitle1"
                    sx={(theme) => ({
                      fontSize: theme.typography.pxToRem(14),
                      lineHeight: theme.typography.pxToRem(24),
                    })}
                  >
                    {organization?.label}
                  </Typography>
                  {organization?.description && (
                    // A full stop read only by screen readers separates name and organization:
                    // "Direzione Mobilità. Comune di Milano"
                    <Box component="span" sx={visuallyHidden}>
                      .{' '}
                    </Box>
                  )}
                  {organization?.description && (
                    <Typography
                      component="span"
                      variant="subtitle2"
                      sx={(theme) => ({
                        color: theme.palette.text.secondary,
                        fontSize: theme.typography.pxToRem(14),
                        lineHeight: theme.typography.pxToRem(20),
                      })}
                    >
                      {organization.description}
                    </Typography>
                  )}
                </>
              }
              leftSlot={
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
              }
            />
          );
        }}
      />
    );
  },
};

export const WithDecorativeIcon: Story = {
  parameters: {
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story:
          'Icona contestuale a sinistra tramite startAdornment, negli stati default ed errore.',
      },
    },
  },
  render: () => (
    <Stack spacing={3} sx={{ minWidth: 320 }}>
      <MISelect
        fullWidth
        label="Ente"
        options={BASIC_OPTIONS}
        value="1"
        onChange={() => undefined}
        startAdornment={
          <InputAdornment position="start">
            <AccountBalanceIcon />
          </InputAdornment>
        }
      />
    </Stack>
  ),
};
