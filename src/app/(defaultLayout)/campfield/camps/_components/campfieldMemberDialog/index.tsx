'use client';

import clsx from 'clsx';

import { Button } from '@/components/buttons/button';
import { IconButton } from '@/components/buttons/iconButton';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogClose } from '@/components/dialog/DialogClose.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogFoot } from '@/components/dialog/DialogFoot.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { WarningCircleIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { Stepper } from '@/components/inputs/stepper';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './CampfieldMemberDialog.module.scss';

import type { DialogProps as RadixDialogProps } from '@radix-ui/react-dialog';
import type { CSSProperties } from 'react';

export type DialogProps = RadixDialogProps;

const Tooltip1 = () => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <>
      <IconButton
        size="2rem"
        {...triggerProps}
        style={{ marginLeft: '0.6rem' }}
        id="asd111"
      >
        <WarningCircleIcon />
      </IconButton>
      {isOpen && (
        <Tooltip
          {...tooltipProps}
          style={{
            maxWidth: '34rem',
            zIndex: 1000,
            ...(
              tooltipProps as {
                style?: CSSProperties;
              }
            ).style,
          }}
        >
          <TooltipDescription>
            유아(36개월 미만)는 인원수에 포함되지 않습니다.
          </TooltipDescription>
        </Tooltip>
      )}
    </>
  );
};

const Tooltip2 = () => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();
  return (
    <>
      <IconButton
        size="2rem"
        {...triggerProps}
        style={{ marginLeft: '0.6rem' }}
      >
        <WarningCircleIcon />
      </IconButton>
      {isOpen && (
        <Tooltip
          {...tooltipProps}
          style={{
            maxWidth: '40rem',
            zIndex: 1000,
            ...(
              tooltipProps as {
                style?: CSSProperties;
              }
            ).style,
          }}
        >
          <TooltipDescription>
            반려견 동반은 캠핑 A사이트에 한해서만 예약 가능합니다.
            <br />
            10kg 미만의 소형견만 가능하며, 최대 2마리까지 동반 가능합니다.
            <br />
            동물보호법상 지정된 8대 맹견*은 동반 불가합니다.
            <br />
            <br />
            *도사견, 아메리칸 핏불테리어, 아메리칸 스태퍼드셔 테리어,
            <br />
            스태퍼드셔 불 테리어, 로트와일러, 티베탄 마스티프, 라이카,
            <br />
            오브차카, 캉갈, 울프독
          </TooltipDescription>
        </Tooltip>
      )}
    </>
  );
};

export const CampfieldMemberDialog = (props: DialogProps) => {
  return (
    <Dialog {...props}>
      <DialogContent maxWidth="34rem">
        <DialogTitle></DialogTitle>
        <DialogBox className={styles['member-dialog-wrap']}>
          <form
            onSubmit={event => {
              event.preventDefault();
            }}
          >
            <div className={styles['form-item']}>
              <label htmlFor="adult">성인</label>
              <Stepper size="small" defaultValue={1} min={1} />
            </div>
            <div className={styles['form-item']}>
              <label htmlFor="child">
                <span>아동</span>
                <span className={styles['small-txt']}>(만 18세 이하)</span>
                <Tooltip1 />
              </label>
              <Stepper size="small" />
            </div>
            <div className={clsx(styles['form-item'], styles.optional)}>
              <label htmlFor="withPet">
                <span>반려견과 함께</span>
                <Tooltip2 />
              </label>
              <Checkbox className="pet-check" />
            </div>
          </form>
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
