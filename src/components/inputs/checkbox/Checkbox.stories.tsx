import { useState } from 'react';
import { Checkbox } from '.';

import { CheckboxGroup } from './CheckboxGroup.ui';

import type { Meta, StoryObj } from '@storybook/react';
import type { ChangeEvent } from 'react';

const metaData: Meta<typeof Checkbox> = {
  title: 'Inputs/Checkbox',
  component: Checkbox,
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      table: {
        defaultValue: { summary: 'medium' },
        type: { summary: 'string' },
      },
    },
    checked: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    readOnly: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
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
} satisfies Meta<typeof Checkbox>;

export default metaData;
type Story = StoryObj<typeof metaData>;

export const Default = {} satisfies Story;

export const Checked = {
  args: { defaultChecked: true },
} satisfies Story;

export const Readonly = {
  args: { defaultChecked: true, readOnly: true },
} satisfies Story;

export const Disabled = {
  args: { defaultChecked: true, disabled: true },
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
  args: { defaultChecked: true, valid: true },
} satisfies Story;

export const Invalid = {
  args: { defaultChecked: true, invalid: true },
} satisfies Story;

export const Group = {
  render: () => {
    return (
      <>
        <CheckboxGroup
          name="checkbox"
          defaultValue={['1']}
          onValueChange={value => {
            console.log('value: ', value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
          <Checkbox value="3">3</Checkbox>
          <Checkbox value="4">4</Checkbox>
          <Checkbox value="5">5</Checkbox>
          <Checkbox value="6">6</Checkbox>
        </CheckboxGroup>
      </>
    );
  },
} satisfies Story;

export const Usage = {
  render: () => {
    const [checkboxValue, setCheckboxValue] = useState<(string | undefined)[]>([
      '1',
    ]);
    const [checkboxGroupValue, setCheckboxGroupValue] = useState<
      (string | undefined)[]
    >(['1']);

    const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;

      setCheckboxValue(prev =>
        prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value],
      );
    };

    return (
      <>
        <h2>Uncontrolled Checkbox</h2>
        <div>
          <Checkbox
            name="checkbox1"
            value="1"
            defaultChecked
            onChange={event => {
              console.log(event.target.value);
            }}
          >
            1
          </Checkbox>
          <Checkbox
            name="checkbox1"
            value="2"
            onChange={event => {
              console.log(event.target.value);
            }}
          >
            2
          </Checkbox>
          <Checkbox
            name="checkbox1"
            value="3"
            onChange={event => {
              console.log(event.target.value);
            }}
          >
            3
          </Checkbox>
          <Checkbox
            name="checkbox1"
            value="4"
            onChange={event => {
              console.log(event.target.value);
            }}
          >
            4
          </Checkbox>
          <Checkbox
            name="checkbox1"
            value="5"
            onChange={event => {
              console.log(event.target.value);
            }}
          >
            5
          </Checkbox>
          <Checkbox
            name="checkbox1"
            value="6"
            onChange={event => {
              console.log(event.target.value);
            }}
          >
            6
          </Checkbox>
        </div>
        <h2>Controlled Checkbox</h2>
        <div>
          <Checkbox
            name="checkbox2"
            value="1"
            checked={checkboxValue.includes('1')}
            onChange={handleCheckboxChange}
          >
            1
          </Checkbox>
          <Checkbox
            name="checkbox2"
            value="2"
            checked={checkboxValue.includes('2')}
            onChange={handleCheckboxChange}
          >
            2
          </Checkbox>
          <Checkbox
            name="checkbox2"
            value="3"
            checked={checkboxValue.includes('3')}
            onChange={handleCheckboxChange}
          >
            3
          </Checkbox>
          <Checkbox
            name="checkbox2"
            value="4"
            checked={checkboxValue.includes('4')}
            onChange={handleCheckboxChange}
          >
            4
          </Checkbox>
          <Checkbox
            name="checkbox2"
            value="5"
            checked={checkboxValue.includes('5')}
            onChange={handleCheckboxChange}
          >
            5
          </Checkbox>
          <Checkbox
            name="checkbox2"
            value="6"
            checked={checkboxValue.includes('6')}
            onChange={handleCheckboxChange}
          >
            6
          </Checkbox>
        </div>
        <h2>Uncontrolled CheckboxGroup</h2>
        <CheckboxGroup
          name="checkbox3"
          defaultValue={['1']}
          onValueChange={value => {
            console.log('uncontrolled value: ', value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
          <Checkbox value="3">3</Checkbox>
          <Checkbox value="4">4</Checkbox>
          <Checkbox value="5">5</Checkbox>
          <Checkbox value="6">6</Checkbox>
        </CheckboxGroup>
        <h2>Controlled CheckboxGroup</h2>
        <CheckboxGroup
          name="checkbox4"
          value={checkboxGroupValue}
          onValueChange={value => {
            console.log('controlled value: ', value);

            setCheckboxGroupValue(value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
          <Checkbox value="3">3</Checkbox>
          <Checkbox value="4">4</Checkbox>
          <Checkbox value="5">5</Checkbox>
          <Checkbox value="6">6</Checkbox>
        </CheckboxGroup>
        <h2>Readonly</h2>
        <CheckboxGroup
          name="checkbox5"
          defaultValue={['1']}
          readOnly
          onValueChange={value => {
            console.log('uncontrolled value: ', value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
          <Checkbox value="3">3</Checkbox>
          <Checkbox value="4">4</Checkbox>
          <Checkbox value="5">5</Checkbox>
          <Checkbox value="6">6</Checkbox>
        </CheckboxGroup>
        <h2>Disabled</h2>
        <CheckboxGroup
          name="checkbox6"
          defaultValue={['1']}
          disabled
          onValueChange={value => {
            console.log('uncontrolled value: ', value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
          <Checkbox value="3">3</Checkbox>
          <Checkbox value="4">4</Checkbox>
          <Checkbox value="5">5</Checkbox>
          <Checkbox value="6">6</Checkbox>
        </CheckboxGroup>
        <h2>Valid</h2>
        <CheckboxGroup
          name="checkbox7"
          defaultValue={['1']}
          valid
          onValueChange={value => {
            console.log('uncontrolled value: ', value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
          <Checkbox value="3">3</Checkbox>
          <Checkbox value="4">4</Checkbox>
          <Checkbox value="5">5</Checkbox>
          <Checkbox value="6">6</Checkbox>
        </CheckboxGroup>
        <h2>Invalid</h2>
        <CheckboxGroup
          name="checkbox8"
          defaultValue={['1']}
          invalid
          onValueChange={value => {
            console.log('uncontrolled value: ', value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
          <Checkbox value="3">3</Checkbox>
          <Checkbox value="4">4</Checkbox>
          <Checkbox value="5">5</Checkbox>
          <Checkbox value="6">6</Checkbox>
        </CheckboxGroup>
      </>
    );
  },
} satisfies Story;

export const FixedControlledValue = {
  render: () => {
    const [checkboxFixedTrue] = useState('1');
    const [checkboxFixedFalse] = useState('');
    const [checkboxGroupFixedFalse] = useState([]);
    const [checkboxGroupFixedTrue] = useState(['1']);

    return (
      <>
        <p>Single Checkbox Fixed True Value</p>
        <Checkbox
          value="1"
          checked={true}
          onChange={event => {
            console.log('onChange checked: ', event.target.checked);
          }}
        >
          1
        </Checkbox>
        <p>Single Checkbox Fixed False Value</p>
        <Checkbox
          value="1"
          checked={false}
          onChange={event => {
            console.log('onChange checked: ', event.target.checked);
          }}
        >
          1
        </Checkbox>
        <p>Checkbox Buttons Fixed True Value</p>
        <Checkbox
          name="checkbox9"
          value="1"
          checked={checkboxFixedTrue === '1'}
          onChange={event => {
            console.log('onChange checked: ', event.target.value);
          }}
        >
          1
        </Checkbox>
        <Checkbox
          name="checkbox9"
          value="2"
          checked={checkboxFixedTrue === '2'}
          onChange={event => {
            console.log('onChange checked: ', event.target.value);
          }}
        >
          2
        </Checkbox>
        <p>Checkbox Buttons Fixed False Value</p>
        <Checkbox
          name="checkbox10"
          value="1"
          checked={checkboxFixedFalse === '1'}
          onChange={event => {
            console.log('onChange checked: ', event.target.value);
          }}
        >
          1
        </Checkbox>
        <Checkbox
          name="checkbox10"
          value="2"
          checked={checkboxFixedFalse === '2'}
          onChange={event => {
            console.log('onChange checked: ', event.target.value);
          }}
        >
          2
        </Checkbox>
        <p>Checkbox Group Fixed False Value</p>
        <CheckboxGroup
          name="checkbox11"
          value={checkboxGroupFixedFalse}
          onValueChange={value => {
            console.log('onValueChange value: ', value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
        </CheckboxGroup>
        <p>Checkbox Group Fixed True Value</p>
        <CheckboxGroup
          name="checkbox12"
          value={checkboxGroupFixedTrue}
          onValueChange={value => {
            console.log('onValueChange value: ', value);
          }}
        >
          <Checkbox value="1">1</Checkbox>
          <Checkbox value="2">2</Checkbox>
        </CheckboxGroup>
      </>
    );
  },
} satisfies Story;
