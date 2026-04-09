import { AlertDialog } from '.';

import { Button } from '@/components/buttons/button';

import { AlertDialogAction } from './AlertDialogAction.ui';
import { AlertDialogBox } from './AlertDialogBox.ui';
import { AlertDialogCancel } from './AlertDialogCancel.ui';
import { AlertDialogContent } from './AlertDialogContent.ui';
import { AlertDialogDescription } from './AlertDialogDescription.ui';
import { AlertDialogFoot } from './AlertDialogFoot.ui';
import { AlertDialogTitle } from './AlertDialogTitle.ui';
import { AlertDialogTrigger } from './AlertDialogTrigger.ui';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Dialog/AlertDialog',
  component: AlertDialog,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: args => (
    <AlertDialog {...args}>
      <AlertDialogTrigger asChild>
        <button type="button">Open</button>
      </AlertDialogTrigger>
      <AlertDialogContent maxWidth="60rem">
        <AlertDialogBox>
          <AlertDialogTitle>Alert Dialog</AlertDialogTitle>
          <AlertDialogDescription>Alert Dialog Content</AlertDialogDescription>
        </AlertDialogBox>
        <AlertDialogFoot>
          <AlertDialogCancel asChild>
            <Button color="gray">취소</Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button>확인</Button>
          </AlertDialogAction>
        </AlertDialogFoot>
      </AlertDialogContent>
    </AlertDialog>
  ),
} satisfies Story;

export const WithoutCancelButton = {
  render: args => (
    <AlertDialog {...args}>
      <AlertDialogTrigger asChild>
        <button type="button">Open</button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogBox>
          <AlertDialogTitle>Alert Dialog</AlertDialogTitle>
          <AlertDialogDescription>Alert Dialog Content</AlertDialogDescription>
        </AlertDialogBox>
        <AlertDialogFoot>
          <AlertDialogAction asChild>
            <Button>확인</Button>
          </AlertDialogAction>
        </AlertDialogFoot>
      </AlertDialogContent>
    </AlertDialog>
  ),
} satisfies Story;
