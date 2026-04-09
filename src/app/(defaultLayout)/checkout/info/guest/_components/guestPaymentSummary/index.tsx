'use client';

import { useState } from 'react';

import { PolicyDialog } from '@/features/common/policyDialog';
import { Button } from '@/components/buttons/button';
import { IconButton } from '@/components/buttons/iconButton';
import { Arrow } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';

import styles from './GuestPaymentSummary.module.scss';

interface GuestPaymentSummaryData {
  totalProductPrice: string;
  deliveryFee: string;
  totalPrice: string;
}

interface GuestPaymentSummaryProps {
  data: GuestPaymentSummaryData;
}

export const GuestPaymentSummary = ({ data }: GuestPaymentSummaryProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles['guest-payment-summary']}>
      <ul className={styles.list}>
        <li>
          <div className={styles['list-item']}>
            <div className={styles['list-item-label']}>총 상품 금액</div>
            <div className={styles['list-item-value']}>
              {data.totalProductPrice}
              <span>원</span>
            </div>
          </div>
        </li>
        <li>
          <div className={styles['list-item']}>
            <div className={styles['list-item-label']}>배송비</div>
            <div className={styles['list-item-value']}>
              {data.deliveryFee}
              <span>원</span>
            </div>
          </div>
        </li>
      </ul>
      <div className={styles.total}>
        <div className={styles['total-main']}>
          <div className={styles['total-main-label']}>최종 결제 금액</div>
          <div className={styles['total-main-value']}>
            {data.totalPrice}
            <span>원</span>
          </div>
        </div>
      </div>
      <dl className={styles.agree}>
        <dt className={styles['agree-title']}>개인정보 수집 및 이용 동의</dt>
        <dd className={styles['agree-content']}>
          <Checkbox size="small">(필수)개인정보 수집 및 이용 동의</Checkbox>
          <IconButton
            onClick={() => {
              setIsOpen(true);
            }}
          >
            <Arrow size="1.4rem" direction="right" />
          </IconButton>
        </dd>
      </dl>
      <div className={styles.action}>
        <Button block>결제하기</Button>
      </div>
      <PolicyDialog open={isOpen} onOpenChange={setIsOpen} />
    </div>
  );
};
