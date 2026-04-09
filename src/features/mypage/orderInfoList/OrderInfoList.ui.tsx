import Link from 'next/link';

import styles from './OrderInfoList.module.scss';

export interface OrderInfoItem {
  orderDate?: string;
  btnOrderNum?: string;
}

export interface OrderInfoProps {
  data: OrderInfoItem;
}

export const OrderInfo = ({ data }: OrderInfoProps) => {
  return (
    <div className={styles['list-info']}>
      {data.orderDate && (
        <div className={styles['list-info-item']}>
          <span className={styles['info-title']}>주문일자</span>
          <span className={styles['order-date']}>{data.orderDate}</span>
        </div>
      )}

      {data.btnOrderNum && (
        <div className={styles['list-info-item']}>
          <span className={styles['info-title']}>주문번호</span>
          <Link href="/" className={styles['btn-order-num']}>
            {data.btnOrderNum}
          </Link>
        </div>
      )}
    </div>
  );
};
