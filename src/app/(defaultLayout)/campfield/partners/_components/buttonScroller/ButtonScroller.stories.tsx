import { ButtonScroller } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Scrollers/ButtonScroller',
  component: ButtonScroller,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    slides: {
      description: 'Array of slide objects with id and label',
    },
    defaultActiveIndex: {
      control: { type: 'number' },
      description: 'Default active slide index',
    },
    activeIndex: {
      control: { type: 'number' },
      description: 'Controlled active slide index',
    },
    onActiveIndexChange: {
      action: 'onActiveIndexChange',
      description: 'Callback when active index changes',
    },
    spaceBetween: {
      control: { type: 'number' },
      description: 'Space between slides in pixels',
    },
  },
  args: {
    defaultActiveIndex: 2,
    slides: [
      { id: 'slide1', label: '버튼 1' },
      { id: 'slide2', label: '버튼 2' },
      { id: 'slide3', label: '버튼 3' },
      { id: 'slide4', label: '버튼 4' },
      { id: 'slide5', label: '버튼 5' },
      { id: 'slide6', label: '버튼 6' },
      { id: 'slide7', label: '버튼 7' },
      { id: 'slide8', label: '버튼 8' },
      { id: 'slide9', label: '버튼 9' },
      { id: 'slide10', label: '버튼 10' },
    ],
  },
} satisfies Meta<typeof ButtonScroller>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: props => <ButtonScroller {...props} />,
} satisfies Story;
