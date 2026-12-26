'use client';

import { MIPaginationSelect } from '@components/MIPaginationSelect';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { breakpointsChromaticValues } from '@theme';
import { useState } from 'react';

const componentMaxWidth = 900;
const options = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 50, label: '50' },
  { value: 100, label: '100' },
];

type StoryArgs = React.ComponentProps<typeof MIPaginationSelect> & {
  labelText: string;
};

const meta: Meta<StoryArgs> = {
  title: 'MI Components/MIPaginationSelect',
  component: MIPaginationSelect,
  tags: ['!dev'],
  parameters: {
    theme: 'next',
    controls: { include: ['labelText'] },
    chromatic: {
      viewports: breakpointsChromaticValues.filter((resolution) => resolution <= componentMaxWidth),
    },
  },
  args: {
    labelText: '',
  },
  argTypes: {
    labelText: {
      control: 'text',
      description:
        'Controllo Storybook: testo della label, che è anche il nome della select; vuoto usa «Items per page».',
    },
    label: { control: false },
    options: { control: false },
    onChange: { control: false },
    value: { control: false },
  },
  render: function RenderPlayground({ labelText }) {
    const [value, setValue] = useState<unknown>(20);
    return (
      <MIPaginationSelect
        label={labelText}
        options={options}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    );
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Playground: Story = {};
