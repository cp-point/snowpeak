import { Datepicker } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Inputs/Datepicker',
  component: Datepicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    // defaultValue: new Date(),
    textFieldProps: { placeholder: 'YYYY-MM-DD' },
  },
} satisfies Meta<typeof Datepicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = {
  args: {
    size: 'small',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
  },
};

export const Underline: Story = {
  args: {
    variant: 'underline',
  },
};

export const ReadOnly: Story = {
  args: {
    readOnly: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Valid: Story = {
  args: {
    valid: true,
  },
};

export const Invalid: Story = {
  args: {
    invalid: true,
  },
};

export const Block: Story = {
  args: {
    block: true,
  },
};

export const Controlled: Story = {
  args: {
    value: new Date(),
  },
  parameters: {
    docs: {
      description: {
        story: '`value` prop을 통해 외부에서 값을 제어할 수 있습니다.',
      },
    },
  },
};

export const WithValueChangeHandler: Story = {
  args: {
    onValueChange: (date: Date) => {
      console.log('Selected date:', date);
    },
  },
  parameters: {
    docs: {
      description: {
        story: '`onValueChange` 핸들러를 통해 선택된 날짜를 받을 수 있습니다.',
      },
    },
  },
};
