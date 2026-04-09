import { Dialog } from '.';

import { Button } from '@/components/buttons/button';

import { DialogBox } from './DialogBox.ui';
import { DialogClose } from './DialogClose.ui';
import { DialogContent } from './DialogContent.ui';
import { DialogFoot } from './DialogFoot.ui';
import { DialogTitle } from './DialogTitle.ui';
import { DialogTrigger } from './DialogTrigger.ui';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Dialog/Dialog',
  component: Dialog,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button">모달 열기</button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Dialog</DialogTitle>
        <DialogBox>Dialog Content</DialogBox>
        <DialogFoot>
          <DialogClose asChild>
            <Button color="gray">닫기</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>확인</Button>
          </DialogClose>
        </DialogFoot>
      </DialogContent>
    </Dialog>
  ),
};
