import { Select } from '.';

import { SelectOption } from './SelectOption.ui';

import type { Meta, StoryObj } from '@storybook/react';

const metaData = {
  title: 'Inputs/Select',
  component: Select,
  argTypes: {
    block: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    variant: {
      control: 'select',
      options: ['default', 'underline'],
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
    placeholder: '선택해주세요.',
    defaultValue: '1',
  },
} satisfies Meta<typeof Select>;

export default metaData;
type Story = StoryObj<typeof metaData>;

export const Default = {
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Underline = {
  args: { variant: 'underline' },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Readonly = {
  args: { readOnly: true },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Disabled = {
  args: { disabled: true },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Xsmall = {
  args: { size: 'xsmall' },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Small = {
  args: { size: 'small' },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Large = {
  args: { size: 'large' },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Valid = {
  args: { valid: true },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Invalid = {
  args: { invalid: true },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Block = {
  args: { block: true },
  render: props => {
    return (
      <Select {...props}>
        <SelectOption value="1">option 1</SelectOption>
        <SelectOption value="2">option 2</SelectOption>
        <SelectOption value="3">option 3</SelectOption>
      </Select>
    );
  },
} satisfies Story;

export const Usage = {
  render: props => {
    return (
      <>
        <h2>Default</h2>
        <Select {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <Select readOnly {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <Select disabled {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <Select valid {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <Select invalid {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <br />
        <h2>Underline</h2>
        <Select variant="underline" {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <Select variant="underline" readOnly {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <Select variant="underline" disabled {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <Select variant="underline" valid {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
        <Select variant="underline" invalid {...props}>
          <SelectOption value="1">option 1</SelectOption>
          <SelectOption value="2">option 2</SelectOption>
          <SelectOption value="3">option 3</SelectOption>
        </Select>
      </>
    );
  },
} satisfies Story;
