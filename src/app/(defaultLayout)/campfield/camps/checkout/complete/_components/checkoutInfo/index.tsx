'use client';

import { useState } from 'react';
import clsx from 'clsx';

import { ShareDialog } from '@/features/common/shareDialog';
import { ShareIcon } from '@/components/icons';

import styles from './CheckoutInfo.module.scss';

export interface CheckoutInfoData {
  orderNumber: string;
  orderDate: string;
}

export interface CheckoutInfoProps {
  data: CheckoutInfoData;
}

export const CheckoutInfo = ({ data }: CheckoutInfoProps) => {
  const [isOpenShareDialog, setIsOpenShareDialog] = useState(false);

  return (
    <>
      <dl className={styles['info-list']}>
        <div className={styles['info-list-item']}>
          <dt className={styles['info-list-title']}>예약번호</dt>
          <dd className={styles['info-list-content']}>{data.orderNumber}</dd>
        </div>
        <div className={styles['info-list-item']}>
          <dt className={styles['info-list-title']}>예약일자</dt>
          <dd className={styles['info-list-content']}>{data.orderDate}</dd>
        </div>
        <div
          className={clsx(styles['info-list-item'], styles['info-list-share'])}
        >
          <dd className={styles['info-list-content']}>
            <button
              className={styles['share-button']}
              onClick={() => {
                setIsOpenShareDialog(true);
              }}
            >
              예약 정보 공유하기
              <ShareIcon />
            </button>
          </dd>
        </div>
      </dl>
      <ShareDialog
        open={isOpenShareDialog}
        onOpenChange={setIsOpenShareDialog}
      />
    </>
  );
};
