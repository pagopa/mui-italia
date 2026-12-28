import { Button } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { breakpointsChromaticValues } from '@theme';
import { useEffect, useState } from 'react';

import { MISpidSelectOIDialog } from '@components/MISpidSelectOIDialog';
import type { MISpidSelectOIDialogProps } from '@components/MISpidSelectOIDialog';
import { IDPS_MOCK, MOCK_IDP_UNAVAILABLE } from './__mocks__/IDPS.mock';

type StoryArgs = MISpidSelectOIDialogProps & {
  useCustomDisplayNames: boolean;
};

const customDisplayNames = {
  'https://id.lepida.it/idp/shibboleth': 'Lepida personalizzato',
};

const getStoryDisplayNames = ({ useCustomDisplayNames, spidDisplayNames }: StoryArgs) =>
  useCustomDisplayNames ? spidDisplayNames : undefined;

const meta: Meta<StoryArgs> = {
  title: 'MI Components/MISpidSelectOIDialog',
  component: MISpidSelectOIDialog,
  tags: ['!dev'],
  parameters: {
    controls: {
      include: ['show', 'loading', 'error', 'oneIdentityCdnBaseUrl',
        'useCustomDisplayNames',
        'spidDisplayNames',
      ],
    },
    chromatic: {
      viewports: breakpointsChromaticValues,
    },
    docs: {
      description: {
        component:
          'Modale per scegliere un provider di identità e accedere con SPID. La prop `spidDisplayNames` consente di sostituire i nomi predefiniti con una mappa basata su `entityID`; per gli IDP non presenti nella mappa viene mostrato `friendlyName`.',
      },
      story: {
        inline: false,
        iframeHeight: 600,
      },
    },
  },
  args: {
    show: true,
    idps: IDPS_MOCK,
    loading: false,
    error: false,
    oneIdentityCdnBaseUrl: 'https://assets.oneid.pagopa.it',
    onClose: () => {},
    handleSelectIDP: () => {},
    useCustomDisplayNames: false,
    spidDisplayNames: customDisplayNames,
  },
  argTypes: {
    show: {
      control: 'boolean',
      description: 'Determina se la modale è aperta.',
    },
    loading: {
      control: 'boolean',
      description: 'Mostra lo stato di caricamento al posto della lista.',
    },
    error: {
      control: 'boolean',
      description: 'Mostra lo stato di errore.',
    },
    oneIdentityCdnBaseUrl: {
      control: 'radio',
      options: ['https://assets.uat.oneid.pagopa.it', 'https://assets.oneid.pagopa.it'],
      description: 'URL base del CDN usato per caricare i loghi degli IDP.',
    },
    useCustomDisplayNames: {
      control: 'boolean',
      description:
        'Controllo Storybook: con `false` la prop `spidDisplayNames` non viene passata e la modale usa i nomi predefiniti (es. "Lepida ID"). Con `true` viene passata la mappa `spidDisplayNames` modificabile qui sotto: sostituisce quella predefinita, quindi i provider non presenti mostrano il loro `friendlyName`.',
      table: {
        category: 'Controlli Storybook',
      },
    },
    spidDisplayNames: {
      control: 'object',
      description:
        'Mappa `entityID` → nome mostrato, passata al componente quando `useCustomDisplayNames` è `true`. Un nome vuoto o composto solo da spazi viene ignorato e si usa `friendlyName`.',
      if: { arg: 'useCustomDisplayNames' },
    },
    idps: { control: false, table: { disable: true } },
    onClose: { control: false, table: { disable: true } },
    handleSelectIDP: { control: false, table: { disable: true } },
    onUnavailableIdpClick: { control: false, table: { disable: true } },
    translationsMap: { control: false, table: { disable: true } },
  },
  render: (args) => (
    <MISpidSelectOIDialog
      show={args.show}
      idps={args.idps}
      loading={args.loading}
      error={args.error}
      oneIdentityCdnBaseUrl={args.oneIdentityCdnBaseUrl}
      onClose={args.onClose}
      handleSelectIDP={args.handleSelectIDP}
      onUnavailableIdpClick={args.onUnavailableIdpClick}
      translationsMap={args.translationsMap}
      spidDisplayNames={getStoryDisplayNames(args)}
    />
  ),
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const Playground: Story = {
  tags: ['dev'],
};

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Stato iniziale con l’elenco dei provider di identità e i nomi predefiniti.',
      },
    },
  },
};

export const Loading: Story = {
  args: {
    idps: [],
    loading: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Stato mostrato durante il caricamento dell’elenco dei provider di identità.',
      },
    },
  },
};

export const UnavailableIdp: Story = {
  args: {
    idps: [...IDPS_MOCK, MOCK_IDP_UNAVAILABLE],
  },
  parameters: {
    docs: {
      description: {
        story:
          'Selezionando un provider non attivo o con stato diverso da `OK`, viene mostrato un avviso e non viene avviata l’autenticazione.',
      },
    },
  },
};

export const Authorizing: Story = {
  render: function RenderAuthorizing(args) {
    useEffect(() => {
      const btn = document.getElementById(`spid-select-${IDPS_MOCK[0].entityID}`);
      btn?.click();
    }, []);

    return (
      <MISpidSelectOIDialog
        show={args.show}
        idps={args.idps}
        loading={args.loading}
        error={args.error}
        oneIdentityCdnBaseUrl={args.oneIdentityCdnBaseUrl}
        onClose={args.onClose}
        handleSelectIDP={args.handleSelectIDP}
        onUnavailableIdpClick={args.onUnavailableIdpClick}
        translationsMap={args.translationsMap}
        spidDisplayNames={getStoryDisplayNames(args)}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Dopo la selezione di un provider, la modale impedisce la chiusura e mostra il caricamento durante l’autenticazione.',
      },
    },
  },
};

export const CustomDisplayNames: Story = {
  args: {
    useCustomDisplayNames: true,
  },
  parameters: {
    controls: {
      disable: true,
    },
    docs: {
      description: {
        story:
          'La mappa passata a `spidDisplayNames` sostituisce quella predefinita: Lepida mostra il nome personalizzato; gli altri provider usano `friendlyName`.',
      },
    },
  },
};

export const CustomTranslations: Story = {
  args: {
    translationsMap: {
      title: 'Scegli il tuo provider SPID',
      closeButtonAriaLabel: 'Chiudi modale',
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Le stringhe mostrate dalla modale possono essere localizzate passando una `translationsMap` parziale.',
      },
    },
  },
};

export const Interactive: Story = {
  render: function RenderInteractive(args) {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Accedi con SPID
        </Button>
        <MISpidSelectOIDialog
          show={open}
          idps={args.idps}
          loading={args.loading}
          error={args.error}
          oneIdentityCdnBaseUrl={args.oneIdentityCdnBaseUrl}
          onClose={() => {
            setOpen(false);
          }}
          handleSelectIDP={args.handleSelectIDP}
          onUnavailableIdpClick={args.onUnavailableIdpClick}
          translationsMap={args.translationsMap}
          spidDisplayNames={getStoryDisplayNames(args)}
        />
      </>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Esempio interattivo con un pulsante che apre la modale e ne controlla lo stato di visibilità.',
      },
    },
  },
};

export const NoIdpsError: Story = {
  args: {
    idps: [],
    error: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Stato di errore mostrato quando non è possibile caricare la lista oppure quando la lista è vuota.',
      },
    },
  },
};
