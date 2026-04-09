import { Textarea } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const metaData = {
  title: 'Inputs/Textarea',
  component: Textarea,
  argTypes: {
    value: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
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
    block: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['xsmall', 'small', 'medium', 'large'],
      table: {
        type: { summary: 'string' },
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
    placeholder: '내용을 입력하세요.',
  },
} satisfies Meta<typeof Textarea>;

export default metaData;
type Story = StoryObj<typeof metaData>;

export const Default = {} satisfies Story;

export const Readonly = {
  args: { readOnly: true },
} satisfies Story;

export const Disabled = {
  args: { disabled: true },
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
