import { Pagination } from '@/components/pagination';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  args: {
    pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    currentPage: 1,
  },
  render: args => <Pagination {...args} />,
} satisfies Story;
