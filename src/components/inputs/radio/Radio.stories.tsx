import { useState } from 'react';
import { Radio } from '.';

import { RadioGroup } from './RadioGroup.ui';

import type { Meta, StoryObj } from '@storybook/react';
import type { FC } from 'react';

const metaData: Meta<typeof Radio> = {
  title: 'Inputs/Radio',
  component: Radio,
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    checked: {
      control: 'boolean',
    },
    readOnly: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    valid: {
      control: 'boolean',
    },
    invalid: {
      control: 'boolean',
    },
  },
  args: {
    children: '선택',
  },
} satisfies Meta<typeof Radio>;

export default metaData;
type Story = StoryObj<typeof metaData>;

export const Default = {} satisfies Story;

export const Checked = {
  args: { checked: true },
} satisfies Story;

export const Readonly = {
  args: { checked: true, readOnly: true },
} satisfies Story;

export const Disabled = {
  args: { checked: true, disabled: true },
} satisfies Story;

export const Small = {
  args: { size: 'small' },
} satisfies Story;

export const Medium = {
  args: { size: 'medium' },
} satisfies Story;

export const Large = {
  args: { size: 'large' },
} satisfies Story;

export const Valid = {
  args: { checked: true, valid: true },
} satisfies Story;

export const Invalid = {
  args: { checked: true, invalid: true },
} satisfies Story;

export const All = {
  render: () => {
    return (
      <>
        <Radio value="1">선택</Radio>
        <Radio checked value="1">
          선택
        </Radio>
        <Radio readOnly value="1">
          선택
        </Radio>
        <Radio disabled value="1">
          선택
        </Radio>
        <Radio checked disabled value="1">
          선택
        </Radio>
        <Radio valid value="1">
          선택
        </Radio>
        <Radio valid checked value="1">
          선택
        </Radio>
        <Radio invalid value="1">
          선택
        </Radio>
        <Radio invalid checked value="1">
          선택
        </Radio>
      </>
    );
  },
} satisfies Story;

export const Group: FC = () => {
  const [radioGroupValue, setRadioGroupValue] = useState<string>('1');

  return (
    <>
      <RadioGroup
        name="radio1"
        defaultValue="1"
        onValueChange={value => {
          console.log('uncontrolled value: ', value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
      <RadioGroup
        name="radio2"
        value={radioGroupValue}
        onValueChange={value => {
          console.log('controlled value: ', value);

          setRadioGroupValue(value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
    </>
  );
};

export const Usage: FC = () => {
  const [radioGroupValue, setRadioGroupValue] = useState<string>('1');

  return (
    <>
      <h2>Uncontrolled</h2>
      <RadioGroup
        name="radio3"
        defaultValue="1"
        onValueChange={value => {
          console.log('uncontrolled value: ', value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
      <h2>Controlled</h2>
      <RadioGroup
        name="radio4"
        value={radioGroupValue}
        onValueChange={value => {
          console.log('controlled value: ', value);

          setRadioGroupValue(value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
      <h2>Readonly</h2>
      <RadioGroup
        name="radio5"
        defaultValue="1"
        readOnly
        onValueChange={value => {
          console.log('uncontrolled value: ', value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
      <h2>Disabled</h2>
      <RadioGroup
        name="radio6"
        defaultValue="1"
        disabled
        onValueChange={value => {
          console.log('uncontrolled value: ', value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
      <h2>Valid</h2>
      <RadioGroup
        name="radio7"
        defaultValue="1"
        valid
        onValueChange={value => {
          console.log('uncontrolled value: ', value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
      <h2>Invalid</h2>
      <RadioGroup
        name="radio8"
        defaultValue="1"
        invalid
        onValueChange={value => {
          console.log('uncontrolled value: ', value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
    </>
  );
};

export const FixedControlledValue: FC = () => {
  const [radioFixedTrue] = useState('1');
  const [radioFixedFalse] = useState('');
  const [radioGroupFixedFalseValue] = useState('');
  const [radioGroupFixedTrueValue] = useState('1');

  return (
    <>
      <p>Single Radio Fixed True Value</p>
      <Radio value="1" checked>
        1
      </Radio>
      <p>Single Radio Fixed False Value</p>
      <Radio
        value="1"
        checked={false}
        onChange={event => {
          console.log('onChange value: ', event.target.value);
        }}
      >
        1
      </Radio>
      <p>Radio Buttons Fixed True Value</p>
      <Radio name="radio9" value="1" checked={radioFixedTrue === '1'}>
        1
      </Radio>
      <Radio
        name="radio9"
        value="2"
        checked={radioFixedTrue === '2'}
        onChange={event => {
          console.log('onChange value: ', event.target.value);
        }}
      >
        2
      </Radio>
      <p>Radio Buttons Fixed False Value</p>
      <Radio
        name="radio10"
        value="1"
        checked={radioFixedFalse === '1'}
        onChange={event => {
          console.log('onChange value: ', event.target.value);
        }}
      >
        1
      </Radio>
      <Radio
        name="radio10"
        value="2"
        checked={radioFixedFalse === '2'}
        onChange={event => {
          console.log('onChange value: ', event.target.value);
        }}
      >
        2
      </Radio>
      <p>Radio Group Fixed False Value</p>
      <RadioGroup
        name="radio11"
        value={radioGroupFixedFalseValue}
        onValueChange={value => {
          console.log('onValueChange value: ', value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
      <p>Radio Group Fixed True Value</p>
      <RadioGroup
        name="radio12"
        value={radioGroupFixedTrueValue}
        onValueChange={value => {
          console.log('onValueChange value: ', value);
        }}
      >
        <Radio value="1">1</Radio>
        <Radio value="2">2</Radio>
        <Radio value="3">3</Radio>
        <Radio value="4">4</Radio>
        <Radio value="5">5</Radio>
        <Radio value="6">6</Radio>
      </RadioGroup>
    </>
  );
};
