import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';

import styles from './MemberCheckoutInfo.module.scss';

export interface MemberCheckoutInfoData {
  orderNumber: string;
  orderDate: string;
}

export interface MemberCheckoutInfoProps {
  data: MemberCheckoutInfoData;
}

export const MemberCheckoutInfo = ({ data }: MemberCheckoutInfoProps) => {
  return (
    <>
      <CheckoutContentHeader>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>주문 정보</CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <dl className={styles['info-list']}>
        <div className={styles['info-list-item']}>
          <dt className={styles['info-list-title']}>주문번호</dt>
          <dd className={styles['info-list-content']}>{data.orderNumber}</dd>
        </div>
        <div className={styles['info-list-item']}>
          <dt className={styles['info-list-title']}>주문일자</dt>
          <dd className={styles['info-list-content']}>{data.orderDate}</dd>
        </div>
      </dl>
    </>
  );
};
