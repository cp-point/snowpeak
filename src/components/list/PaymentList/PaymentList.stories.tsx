import { PaymentList } from '@/components/list/PaymentList';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof PaymentList> = {
  title: 'List/PaymentList',
  component: PaymentList,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: '추가할 CSS 클래스명',
    },
    items: {
      description: '결제 정보 항목들',
    },
  },
};

export default meta;

type Story = StoryObj<typeof PaymentList>;

export const Default: Story = {
  args: {
    items: [
      {
        summary: { label: '총 상품 금액', value: '150,000원' },
        details: [
          { label: '상품 금액', value: '999,999원' },
          { label: '배송비', value: '0원' },
        ],
      },
      {
        summary: { label: '총 할인 금액', value: '999,999원' },
        details: [
          { label: '상품 할인', value: '243,500원' },
          { label: 'SPpt 사용', value: '20,000 SPpt' },
        ],
      },
      {
        summary: { label: '총 할인 금액', value: '999,999원' },
        details: [
          { label: '상품 할인', value: '243,500원' },
          { label: 'SPpt 사용', value: '20,000 SPpt' },
        ],
      },
      {
        summary: { label: '총 결제 금액', value: '193,885원' },
        details: [
          { label: '적립 예정 SPpt', value: '152,355 SPpt' },
          { label: '적립 예정 LVpt', value: '387,770 LVpt' },
        ],
      },
    ],
  },
};

export const NoDetails: Story = {
  args: {
    items: [
      {
        summary: { label: '총 상품 금액', value: '150,000원' },
      },
      {
        summary: { label: '총 할인 금액', value: '999,999원' },
      },
      {
        summary: { label: '총 할인 금액', value: '999,999원' },
      },
      {
        summary: { label: '총 결제 금액', value: '193,885원' },
      },
    ],
  },
};
