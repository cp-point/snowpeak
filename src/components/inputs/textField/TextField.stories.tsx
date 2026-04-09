import { TextField } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const metaData = {
  title: 'Inputs/TextField',
  component: TextField,
  argTypes: {
    block: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['xsmall', 'small', 'medium', 'large'],
    },
    variant: {
      control: 'select',
      options: ['default', 'underline'],
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    disabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    readOnly: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    valid: {
      control: 'boolean',
    },
    invalid: {
      control: 'boolean',
    },
  },
  args: {
    value: '내용',
    placeholder: '내용을 입력해주세요.',
  },
} satisfies Meta<typeof TextField>;

export default metaData;
type Story = StoryObj<typeof metaData>;

export const Default = {} satisfies Story;

export const Readonly = {
  args: { readOnly: true },
} satisfies Story;

export const Disabled = {
  args: { disabled: true },
} satisfies Story;

export const Xsmall = {
  args: { size: 'xsmall' },
} satisfies Story;

export const Small = {
  args: { size: 'small' },
} satisfies Story;

export const Medium = {
  args: { size: 'medium' },
} satisfies Story;

export const Large = {
  args: { size: 'large' },
} satisfies Story;

export const Valid = {
  args: { valid: true },
} satisfies Story;

export const Invalid = {
  args: { invalid: true },
} satisfies Story;

export const Block = {
  args: { block: true },
} satisfies Story;
