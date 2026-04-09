import { useState } from 'react';
import { Stepper } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Inputs/Stepper',
  component: Stepper,
  tags: ['autodocs'],
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small = {
  args: {
    size: 'small',
  },
} satisfies Story;

export const ReadOnly = {
  args: {
    readOnly: true,
  },
} satisfies Story;

export const Disabled = {
  args: {
    disabled: true,
  },
} satisfies Story;

export const Valid = {
  args: {
    defaultValue: 50,
    valid: true,
  },
} satisfies Story;

export const Invalid = {
  args: {
    defaultValue: 50,
    invalid: true,
  },
} satisfies Story;

export const Usage = () => {
  const [value, setValue] = useState(0);

  return (
    <>
      <h2>Uncontrolled</h2>
      <Stepper defaultValue={0} onValueChange={console.log} />
      <h2>Controlled</h2>
      <Stepper
        value={value}
        onValueChange={value => {
          console.log('value: ', value);
          setValue(value);
        }}
      />
    </>
  );
};
