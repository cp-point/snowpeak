import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';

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
