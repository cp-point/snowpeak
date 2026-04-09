import { CampfieldCalendarDialog } from '@/app/(defaultLayout)/campfield/camps/_components/campfieldCalendarDialog';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'features/campfield/CampfieldCalendarDialog',
  component: CampfieldCalendarDialog,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof CampfieldCalendarDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: () => {
    return <CampfieldCalendarDialog defaultOpen />;
  },
} satisfies Story;
