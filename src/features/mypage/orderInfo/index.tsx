import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';
import styles from './OrderInfo.module.scss';

export interface PointCheckoutInfoData {
  orderNumber: string;
  orderDate: string;
}

export interface PointCheckoutInfoProps {
  data: PointCheckoutInfoData;
}

export const OrderInfo = ({ data }: PointCheckoutInfoProps) => {
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>주문 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <dl className={styles['info-list']}>
        <div className={styles['info-list-item']}>
          <dt className={styles['info-list-title']}>주문일자</dt>
          <dd className={styles['info-list-content']}>{data.orderDate}</dd>
        </div>
        <div className={styles['info-list-item']}>
          <dt className={styles['info-list-title']}>주문번호</dt>
          <dd className={styles['info-list-content']}>{data.orderNumber}</dd>
        </div>
      </dl>
    </>
  );
};
