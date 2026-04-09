import { Anchor } from './Anchor.ui';

import type { Meta, StoryObj } from '@storybook/react';

const SearchIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      width="1em"
      height="1em"
      fill="currentcolor"
    >
      <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
    </svg>
  );
};

const meta = {
  title: 'Buttons/Anchor',
  component: Anchor,
  argTypes: {
    block: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    variant: {
      control: 'select',
      options: ['default', 'outline', 'icon'],
      table: {
        type: { summary: 'string' },
      },
    },
    size: {
      control: 'select',
      options: ['xsmall', 'small', 'medium', 'large'],
      table: {
        type: { summary: 'string' },
      },
    },
    color: {
      control: 'select',
      options: ['default', 'gray'],
      table: {
        type: { summary: 'string' },
      },
    },
    disabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    children: {
      control: 'text',
    },
  },
  args: {
    children: '버튼',
    href: '/',
  },
} satisfies Meta<typeof Anchor>;

export default meta;
type Story = StoryObj<typeof Anchor>;

export const Default = {} satisfies Story;

export const Gray = {
  args: { color: 'gray' },
} satisfies Story;

export const Outline = {
  args: { variant: 'outline' },
} satisfies Story;

export const Disabled = {
  args: { disabled: true },
} satisfies Story;

export const Icon = {
  args: {
    variant: 'icon',
    children: <SearchIcon />,
  },
} satisfies Story;

export const Xsmall = {
  args: { size: 'xsmall' },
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

export const Block = {
  args: { block: true },
} satisfies Story;

export const Usage = {
  parameters: {
    layout: 'padded',
  },
  render: () => {
    return (
      <>
        <h2>Default</h2>
        <Anchor href="#" size="xsmall">
          버튼
        </Anchor>
        <Anchor href="#" size="small">
          버튼
        </Anchor>
        <Anchor href="#">버튼</Anchor>
        <Anchor href="#" size="large">
          버튼
        </Anchor>
        <Anchor href="#" disabled>
          버튼
        </Anchor>
        <h2>Gray</h2>
        <Anchor href="#" color="gray" size="xsmall">
          버튼
        </Anchor>
        <Anchor href="#" color="gray" size="small">
          버튼
        </Anchor>
        <Anchor href="#" color="gray">
          버튼
        </Anchor>
        <Anchor href="#" color="gray" size="large">
          버튼
        </Anchor>
        <Anchor href="#" color="gray" disabled>
          버튼
        </Anchor>
        <h2>Outline</h2>
        <Anchor href="#" variant="outline" size="xsmall">
          버튼
        </Anchor>
        <Anchor href="#" variant="outline" size="small">
          버튼
        </Anchor>
        <Anchor href="#" variant="outline">
          버튼
        </Anchor>
        <Anchor href="#" variant="outline" size="large">
          버튼
        </Anchor>
        <Anchor href="#" variant="outline" disabled>
          버튼
        </Anchor>
        <h2>Icon</h2>
        <Anchor href="#" variant="icon" size="xsmall">
          <SearchIcon />
        </Anchor>
        <Anchor href="#" variant="icon" size="small">
          <SearchIcon />
        </Anchor>
        <Anchor href="#" variant="icon">
          <SearchIcon />
        </Anchor>
        <Anchor href="#" variant="icon" size="large">
          <SearchIcon />
        </Anchor>
        <Anchor href="#" variant="icon" disabled>
          <SearchIcon />
        </Anchor>
        <br />
        <Anchor href="#">
          <SearchIcon />
          버튼
        </Anchor>
        <Anchor href="#">
          버튼
          <SearchIcon />
        </Anchor>
      </>
    );
  },
} satisfies Story;
