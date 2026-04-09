import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';

import styles from './GuestCheckoutInfo.module.scss';

export interface GuestCheckoutInfoData {
  orderNumber: string;
  orderDate: string;
}

export interface GuestCheckoutInfoProps {
  data: GuestCheckoutInfoData;
}

export const GuestCheckoutInfo = ({ data }: GuestCheckoutInfoProps) => {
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
