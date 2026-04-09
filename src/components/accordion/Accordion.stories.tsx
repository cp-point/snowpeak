import { useState } from 'react';
import { Accordion } from '.';

import { AccordionContent } from '@/components/accordion/AccordionContent.ui';
import { AccordionItem } from '@/components/accordion/AccordionItem.ui';
import { AccordionTrigger } from '@/components/accordion/AccordionTrigger.ui';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'List/Accordion',
  component: Accordion,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  args: {
    type: 'single',
  },
  render: ({ type }) => (
    <Accordion type={type}>
      <AccordionItem value="item1">
        <AccordionTrigger>아코디언 아이템 1</AccordionTrigger>
        <AccordionContent>
          아코디언의 첫 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>아코디언 아이템 2</AccordionTrigger>
        <AccordionContent>
          아코디언의 두 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>아코디언 아이템 3</AccordionTrigger>
        <AccordionContent>
          아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
} satisfies Story;

export const Multiple = {
  args: {
    type: 'multiple',
  },
  render: ({ type }) => (
    <Accordion type={type}>
      <AccordionItem value="item1">
        <AccordionTrigger>아코디언 아이템 1</AccordionTrigger>
        <AccordionContent>
          아코디언의 첫 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>아코디언 아이템 2</AccordionTrigger>
        <AccordionContent>
          아코디언의 두 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>아코디언 아이템 3</AccordionTrigger>
        <AccordionContent>
          아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
} satisfies Story;

export const Disabled = {
  args: {
    type: 'single',
  },
  render: ({ type }) => (
    <Accordion type={type}>
      <AccordionItem value="item1">
        <AccordionTrigger>아코디언 아이템 1</AccordionTrigger>
        <AccordionContent>
          아코디언의 첫 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>아코디언 아이템 2</AccordionTrigger>
        <AccordionContent>
          아코디언의 두 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger disabled>아코디언 아이템 3</AccordionTrigger>
        <AccordionContent>
          아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이 들어갑니다.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
} satisfies Story;

export const DefaultOpen = {
  args: {
    type: 'single',
  },
  render: ({ type }) => {
    const [value, setValue] = useState('item2');
    const [value2, setValue2] = useState(['item2']);
    const typedType = type as 'single';

    return (
      <>
        <h2>Single Uncontrolled</h2>
        <Accordion
          type={typedType}
          defaultValue="item2"
          onValueChange={console.log}
        >
          <AccordionItem value="item1">
            <AccordionTrigger>아코디언 아이템 1</AccordionTrigger>
            <AccordionContent>
              아코디언의 첫 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item2">
            <AccordionTrigger>아코디언 아이템 2</AccordionTrigger>
            <AccordionContent>
              아코디언의 두 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item3">
            <AccordionTrigger>아코디언 아이템 3</AccordionTrigger>
            <AccordionContent>
              아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <br />
        <h2>Multiple Uncontrolled</h2>
        <Accordion
          type="multiple"
          defaultValue={['item1', 'item2']}
          onValueChange={console.log}
        >
          <AccordionItem value="item1">
            <AccordionTrigger>아코디언 아이템 1</AccordionTrigger>
            <AccordionContent>
              아코디언의 첫 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item2">
            <AccordionTrigger>아코디언 아이템 2</AccordionTrigger>
            <AccordionContent>
              아코디언의 두 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item3">
            <AccordionTrigger>아코디언 아이템 3</AccordionTrigger>
            <AccordionContent>
              아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <br />
        <h2>Single Controlled</h2>
        <Accordion
          type="single"
          value={value}
          onValueChange={value => {
            console.log('onValueChange', value);
            setValue(value);
          }}
        >
          <AccordionItem value="item1">
            <AccordionTrigger>아코디언 아이템 1</AccordionTrigger>
            <AccordionContent>
              아코디언의 첫 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item2">
            <AccordionTrigger>아코디언 아이템 2</AccordionTrigger>
            <AccordionContent>
              아코디언의 두 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item3">
            <AccordionTrigger>아코디언 아이템 3</AccordionTrigger>
            <AccordionContent>
              아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <br />
        <h2>Multiple Controlled</h2>
        <Accordion type="multiple" value={value2} onValueChange={setValue2}>
          <AccordionItem value="item1">
            <AccordionTrigger>아코디언 아이템 1</AccordionTrigger>
            <AccordionContent>
              아코디언의 첫 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item2">
            <AccordionTrigger>아코디언 아이템 2</AccordionTrigger>
            <AccordionContent>
              아코디언의 두 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item3">
            <AccordionTrigger>아코디언 아이템 3</AccordionTrigger>
            <AccordionContent>
              아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </>
    );
  },
} satisfies Story;
