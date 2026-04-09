import { EmptyPlaceholder } from '.';

import { EmptyPlaceholderDescription } from './EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from './EmptyPlaceholderWarningIcon.ui';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Placeholder/EmptyPlaceholder',
  component: EmptyPlaceholder,
  tags: ['autodocs'],
  args: {
    children: '텍스트',
  },
} satisfies Meta<typeof EmptyPlaceholder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => (
    <EmptyPlaceholder {...args}>
      <EmptyPlaceholderWarningIcon />
      <EmptyPlaceholderDescription>
        검색 결과가 없습니다. <br />
        입력한 내용을 다시 한번 확인해 주세요.
      </EmptyPlaceholderDescription>
    </EmptyPlaceholder>
  ),
} satisfies Story;
