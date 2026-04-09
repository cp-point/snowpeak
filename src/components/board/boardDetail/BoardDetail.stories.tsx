import { BoardDetail } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Board/BoardDetail',
  component: BoardDetail,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BoardDetail>;

export default meta;
type Story = StoryObj<typeof meta>;

const dummyContent = '<div>에디터 영역</div>';

export const Default: Story = {
  args: {
    data: {
      title: '스노우피크 코리아 창립기념일 내부 행사로 인한 스토어 휴무 안내',
      date: '2024.10.29',
      isNotice: true,
      listHref: '#',
      next: {
        title: '2024 추석 연휴에 따른 스노우피크 스토어 휴무 안내',
        href: '#',
      },
      editorContent: dummyContent,
    },
  },
};
