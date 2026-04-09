'use client';

import clsx from 'clsx';

import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogClose } from '@/components/dialog/DialogClose.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogFoot } from '@/components/dialog/DialogFoot.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { useBreakpoint } from '@/libs/mediaQuery';

import { EventApplyInfo } from '../eventApplyInfo';
import { EventJoinInfo } from '../eventJoinInfo';
import styles from './FieldEventList.module.scss';

export interface Field {
  id?: number;
  eventTitle?: string;
  period?: string;
  applyDate?: string;
  status?: string;
  applyStatus?: string;
  btnActions?: {
    exchange?: boolean;
    cancel?: boolean;
    return?: boolean;
    paymemtCancel?: boolean;
  };
}
interface FieldItemProps {
  item: Field;
  index: number;
}
const BUTTON_LABELS: Record<keyof Field['btnActions'], string> = {
  exchange: '교환 신청',
  cancel: '주문 취소',
  return: '반품 신청',
  paymemtCancel: '결제 취소',
};
export const FieldEventListItem = ({ item, index }: FieldItemProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={styles['list-num']}>{index + 1}</div>
        {isPc ? (
          <>
            <div className={styles.title}>
              <Dialog>
                <DialogTrigger asChild>
                  <button type="button">{item.eventTitle}</button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>필드 이벤트 참여 상세</DialogTitle>
                  <DialogBox>
                    <EventJoinInfo />
                    <EventApplyInfo applyStatus={item.applyStatus} />
                  </DialogBox>
                  <DialogFoot className={styles['dialog-foot']}>
                    {item.applyStatus !== '당첨' && (
                      <DialogClose asChild className={styles['dialog-close']}>
                        <Button color="gray">신청취소</Button>
                      </DialogClose>
                    )}
                    <DialogClose asChild className={styles['dialog-close']}>
                      <Button>확인</Button>
                    </DialogClose>
                  </DialogFoot>
                </DialogContent>
              </Dialog>
            </div>
            <div className={styles.period}>{item.period}</div>
          </>
        ) : (
          <div className={styles['middle-wrap']}>
            <div className={styles.title}>
              <Dialog>
                <DialogTrigger asChild>
                  <button type="button">{item.eventTitle}</button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>필드 이벤트 참여 상세</DialogTitle>
                  <DialogBox>
                    <EventJoinInfo />
                    <EventApplyInfo applyStatus={item.applyStatus} />
                  </DialogBox>
                  <DialogFoot className={styles['dialog-foot']}>
                    {item.applyStatus !== '당첨' && (
                      <DialogClose asChild className={styles['dialog-close']}>
                        <Button color="gray">신청취소</Button>
                      </DialogClose>
                    )}
                    <DialogClose asChild className={styles['dialog-close']}>
                      <Button>확인</Button>
                    </DialogClose>
                  </DialogFoot>
                </DialogContent>
              </Dialog>
            </div>
            <div className={styles.period}>{item.period}</div>
          </div>
        )}
        {isPc ? (
          <>
            <div className={styles.date}>{item.applyDate}</div>
            <div className={styles['btn-status-wrap']}>
              <span className={styles['text-status']}>{item.status}</span>
              {item.status === '신청중' && (
                <button className={clsx(styles['btn-apply'], styles.cancel)}>
                  신청 취소
                </button>
              )}
              {item.btnActions &&
                Object.entries(item.btnActions)
                  .filter(([, visible]) => visible)
                  .map(([key]) => (
                    <button key={key} className={styles['btn-apply']}>
                      {BUTTON_LABELS[key as keyof typeof BUTTON_LABELS]}
                    </button>
                  ))}
            </div>
          </>
        ) : (
          <div className={styles['end-wrap']}>
            <div className={styles.date}>{item.applyDate}</div>
            <div className={styles['btn-status-wrap']}>
              <span className={styles['text-status']}>{item.status}</span>
              {item.status === '신청중' && (
                <button className={clsx(styles['btn-apply'], styles.cancel)}>
                  신청 취소
                </button>
              )}
              {item.btnActions &&
                Object.entries(item.btnActions)
                  .filter(([, visible]) => visible)
                  .map(([key]) => (
                    <button key={key} className={styles['btn-apply']}>
                      {BUTTON_LABELS[key as keyof typeof BUTTON_LABELS]}
                    </button>
                  ))}
            </div>
          </div>
        )}
      </div>
    </li>
  );
};
