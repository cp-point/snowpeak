import { Tag } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Others/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: {
    children: '텍스트',
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Outline = {
  args: {
    variant: 'outline',
  },
} satisfies Story;

export const Small = {
  args: {
    size: 'small',
  },
} satisfies Story;

export const Red = {
  args: {
    color: 'red',
  },
} satisfies Story;

export const Gray = {
  args: {
    color: 'gray',
  },
} satisfies Story;

export const LightGray = {
  args: {
    color: 'light-gray',
  },
} satisfies Story;

export const DarkGray = {
  args: {
    color: 'dark-gray',
  },
} satisfies Story;
