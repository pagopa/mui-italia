import { MISkipLink } from '@components/MISkipLink';
import { Box, Typography } from '@mui/material';
import { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof MISkipLink> = {
  title: 'MI Components/MISkipLink',
  component: MISkipLink,
  parameters: {
    layout: 'fullscreen',
    controls: { include: ['label'] },
    // the link is fixed in the window: in the docs page the story needs its own iframe
    docs: { story: { inline: false, height: '280px' } },
  },
  args: {
    label: 'Vai al contenuto principale',
  },
  argTypes: {
    label: {
      control: { type: 'text' },
      table: { type: { summary: 'string' } },
      description: 'Testo del link, nella lingua della pagina.',
    },
  },
};

export default meta;

type Story = StoryObj<typeof MISkipLink>;

export const Default: Story = {
  render: (args) => (
    <Box sx={{ p: 2 }}>
      <MISkipLink {...args} />
      <Typography variant="body2" sx={{ mb: 2 }}>
        Premi Tab: il link compare in alto a sinistra. Premi Invio per spostare il focus sul
        contenuto principale.
      </Typography>
      <Box component="header" sx={{ py: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h6" component="p">
          Nome del prodotto
        </Typography>
      </Box>
      <Box component="main" sx={{ py: 2 }}>
        <Typography>Contenuto principale della pagina.</Typography>
      </Box>
    </Box>
  ),
};
