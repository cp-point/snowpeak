'use client';

import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogClose } from '@/components/dialog/DialogClose.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogFoot } from '@/components/dialog/DialogFoot.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { RangeCalendar } from '@/components/rangeCalendar';

import styles from './CampfieldCalendarDialog.module.scss';

import type { DialogProps as RadixDialogProps } from '@radix-ui/react-dialog';

export type DialogProps = RadixDialogProps;

export const CampfieldCalendarDialog = (props: DialogProps) => {
  return (
    <Dialog {...props}>
      <DialogContent maxWidth="59rem">
        <DialogBox>
          <DialogTitle className={styles.title}>이용일정</DialogTitle>
          <RangeCalendar />
          <p className={styles.noti}>
            ※ 매달 1일 21:00 다음 달 한 달간의 예약이 오픈됩니다.
          </p>
        </DialogBox>
        <DialogFoot className={styles.foot}>
          <DialogClose asChild>
            <Button size="small" className={styles.button}>
              확인
            </Button>
          </DialogClose>
        </DialogFoot>
      </DialogContent>
    </Dialog>
  );
};
