import { BoardList } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Board/BoardList',
  component: BoardList,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BoardList>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  {
    id: '1',
    number: 1,
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 스토어 휴무 안내',
    date: '2024-10-29',
    href: '/',
    isNotice: true,
  },
  {
    id: '2',
    number: 2,
    title: '2024 추석 연휴에 따른 스노우피크 스토어 휴무 안내',
    date: '2024-10-29',
    href: '/',
    isNotice: true,
  },
  {
    id: '3',
    number: 3,
    title: '유저서비스 로우체어쇼트 시트교체 이벤트 안내',
    date: '2024-10-29',
    href: '/',
    isNotice: true,
  },
  {
    id: '4',
    number: 4,
    title:
      '교환용 동헤드(N-001R-1), 펙해머 ProC(N-001R) 상품의 자진회수에 대한 안내',
    date: '2024-10-29',
    href: '/',
    isNotice: false,
  },
  {
    id: '5',
    number: 5,
    title: '취급설명서 다운로드 페이지 오픈',
    date: '2024-10-29',
    href: '/',
    isNotice: false,
  },
  {
    id: '6',
    number: 6,
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 스토어 휴무 안내',
    date: '2024-10-29',
    href: '/',
    isNotice: false,
  },
  {
    id: '7',
    number: 7,
    title: '2024 추석 연휴에 따른 스노우피크 스토어 휴무 안내',
    date: '2024-10-29',
    href: '/',
    isNotice: false,
  },
  {
    id: '8',
    number: 8,
    title: '유저서비스 로우체어쇼트 시트교체 이벤트 안내',
    date: '2024-10-29',
    href: '/',
    isNotice: false,
  },
  {
    id: '9',
    number: 9,
    title:
      '교환용 동헤드(N-001R-1), 펙해머 ProC(N-001R) 상품의 자진회수에 대한 안내',
    date: '2024-10-29',
    href: '/',
    isNotice: false,
  },
  {
    id: '10',
    number: 10,
    title: '취급설명서 다운로드 페이지 오픈',
    date: '2024-10-29',
    href: '/',
    isNotice: false,
  },
];

export const Default: Story = {
  args: {
    items,
  },
};
