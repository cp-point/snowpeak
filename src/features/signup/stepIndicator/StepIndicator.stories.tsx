import { StepIndicator } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Features/Signup/StepIndicator',
  component: StepIndicator,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof StepIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentStep: 1,
  },
};
