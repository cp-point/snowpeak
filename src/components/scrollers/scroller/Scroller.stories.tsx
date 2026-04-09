import { useState } from 'react';
import { Scroller } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Scrollers/Scroller',
  component: Scroller,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onActiveIndexChange: {
      action: 'onActiveIndexChange',
    },
  },
  args: {
    defaultActiveIndex: 10,
    slides: [
      { id: '1', label: 'Slide 1' },
      { id: '2', label: 'Slide 2' },
      { id: '3', label: 'Slide 3' },
      { id: '4', label: 'Slide 4' },
      { id: '5', label: 'Slide 5' },
      { id: '6', label: 'Slide 6' },
      { id: '7', label: 'Slide 7' },
      { id: '8', label: 'Slide 8' },
      { id: '9', label: 'Slide 9' },
      { id: '10', label: 'Slide 10' },
      { id: '11', label: 'Slide 11' },
      { id: '12', label: 'Slide 12' },
      { id: '13', label: 'Slide 13' },
      { id: '14', label: 'Slide 14' },
      { id: '15', label: 'Slide 15' },
      { id: '16', label: 'Slide 16' },
      { id: '17', label: 'Slide 17' },
      { id: '18', label: 'Slide 18' },
      { id: '19', label: 'Slide 19' },
      { id: '20', label: 'Slide 20' },
      { id: '21', label: 'Slide 21' },
      { id: '22', label: 'Slide 22' },
      { id: '23', label: 'Slide 23' },
      { id: '24', label: 'Slide 24' },
      { id: '25', label: 'Slide 25' },
      { id: '26', label: 'Slide 26' },
      { id: '27', label: 'Slide 27' },
      { id: '28', label: 'Slide 28' },
      { id: '29', label: 'Slide 29' },
      { id: '30', label: 'Slide 30' },
      { id: '31', label: 'Slide 31' },
      { id: '32', label: 'Slide 32' },
      { id: '33', label: 'Slide 33' },
      { id: '34', label: 'Slide 34' },
      { id: '35', label: 'Slide 35' },
      { id: '36', label: 'Slide 36' },
      { id: '37', label: 'Slide 37' },
      { id: '38', label: 'Slide 38' },
      { id: '39', label: 'Slide 39' },
      { id: '40', label: 'Slide 40' },
      { id: '41', label: 'Slide 41' },
      { id: '42', label: 'Slide 42' },
      { id: '43', label: 'Slide 43' },
      { id: '44', label: 'Slide 44' },
      { id: '45', label: 'Slide 45' },
      { id: '46', label: 'Slide 46' },
      { id: '47', label: 'Slide 47' },
      { id: '48', label: 'Slide 48' },
      { id: '49', label: 'Slide 49' },
      { id: '50', label: 'Slide 50' },
      { id: '51', label: 'Slide 51' },
      { id: '52', label: 'Slide 52' },
      { id: '53', label: 'Slide 53' },
    ],
  },
} satisfies Meta<typeof Scroller>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: props => <Scroller {...props} />,
} satisfies Story;

export const Usage = {
  render: props => {
    const [activeIndex, setActiveIndex] = useState(10);
    return (
      <>
        <h2>Uncontrolled</h2>
        <Scroller
          {...props}
          defaultActiveIndex={10}
          onActiveIndexChange={value => {
            console.log('activeIndex changed:', value);
          }}
        />
        <h2>Controlled</h2>
        <Scroller
          {...props}
          activeIndex={activeIndex}
          onActiveIndexChange={value => {
            console.log('activeIndex changed:', value);
            setActiveIndex(value);
          }}
        />
      </>
    );
  },
} satisfies Story;
