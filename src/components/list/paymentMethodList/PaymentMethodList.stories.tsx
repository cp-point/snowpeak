import { PaymentMethodList } from '.';

import { PaymentMethodListAccount } from './PaymentMethodListAccount.ui';
import { PaymentMethodListCredit } from './PaymentMethodListCredit.ui';
import { PaymentMethodListPoint } from './PaymentMethodListPoint.ui';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof PaymentMethodList> = {
  title: 'List/PaymentMethodList',
  component: PaymentMethodList,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof PaymentMethodList>;

export const Default: Story = {
  render: () => (
    <PaymentMethodList>
      <PaymentMethodListCredit
        name="paymentMethod"
        id="credit"
        value="credit"
        defaultChecked
      />
      <PaymentMethodListAccount
        name="paymentMethod"
        id="account"
        value="account"
      />
      <PaymentMethodListPoint name="paymentMethod" id="point" value="point" />
    </PaymentMethodList>
  ),
};
