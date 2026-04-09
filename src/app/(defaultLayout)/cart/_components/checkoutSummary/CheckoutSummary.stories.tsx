import { CheckoutSummary } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof CheckoutSummary> = {
  title: 'Features/Cart/CheckoutSummary',
  component: CheckoutSummary,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    className: {
      control: 'text',
      description: '추가할 CSS 클래스명',
    },
    items: {
      description: '결제 정보',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      {
        label: '총 상품 금액',
        value: '2,176,500원',
      },
      {
        label: '배송비',
        value: '0원',
      },
      {
        label: '총 할인 금액',
        value: '999,999원',
      },
      {
        label: '총 결제 금액',
        value: '1,938,850원',
      },
    ],
  },
};
