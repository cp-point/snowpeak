import { InfoList } from '@/components/list/infoList';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof InfoList> = {
  title: 'List/InfoList',
  component: InfoList,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    columns: {
      control: { type: 'number', min: 1, max: 6 },
      description: 'PC에서 표시할 열의 개수',
    },
    labelWidth: {
      control: { type: 'text' },
      description: '라벨 영역 너비',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { label: '이름', value: '홍설희' },
      { label: '연락처', value: '010-1234-5678' },
      {
        label: '주소',
        value: '부산 강서구 녹산산단382로14번가길 29(송정동) 1층 미금기업',
      },
      {
        label: '배송 메시지',
        value:
          '배송 전 연락부탁드립니다. 지정일 맞춰서 할 수 있는지 확인하고요.',
      },
      { label: '예약자명', value: '홍설희' },
      { label: '휴대폰 번호', value: '010-1234-5678' },
      { label: '예약 인원', value: '성인 3명, 아동 3명, 반려견과 함께' },
      { label: '차량 등록', value: '123가1234' },
      { label: '여권번호', value: 'M123456789O123' },
      { label: '국가정보', value: '한국' },
    ],
    columns: 3,
    labelWidth: '94px',
  },
};
