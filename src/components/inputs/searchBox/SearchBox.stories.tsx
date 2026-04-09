import { SearchBox } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Inputs/SearchBox',
  component: SearchBox,
  tags: ['autodocs'],
  argTypes: {
    block: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['xsmall', 'small', 'medium', 'large'],
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
    variant: {
      control: 'select',
      options: ['default', 'underline'],
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    placeholder: {
      control: 'text',
    },
    readOnly: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    disabled: {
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
    placeholder: '검색어를 입력하세요',
  },
} satisfies Meta<typeof SearchBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const XSmall = {
  args: {
    size: 'xsmall',
  },
} satisfies Story;

export const Small = {
  args: {
    size: 'small',
  },
} satisfies Story;

export const Large = {
  args: {
    size: 'large',
  },
} satisfies Story;

export const Underline = {
  args: {
    variant: 'underline',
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
    valid: true,
  },
} satisfies Story;

export const Invalid = {
  args: {
    invalid: true,
  },
} satisfies Story;

export const Block = {
  args: {
    block: true,
  },
} satisfies Story;
