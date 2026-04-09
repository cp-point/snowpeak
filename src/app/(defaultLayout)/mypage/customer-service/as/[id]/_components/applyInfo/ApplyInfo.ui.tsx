import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';

import styles from './ApplyInfo.module.scss';

export interface ApplyInfoItem {
  orderDate?: string;
  btnOrderNum?: string;
  orderStatus?: string;
}

export interface ApplyInfoProps {
  data: ApplyInfoItem;
}

export const ApplyInfo = ({ data }: ApplyInfoProps) => {
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>접수 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <div className={styles['list-info']}>
        {data.btnOrderNum && (
          <div className={styles['list-info-item']}>
            <span className={styles['info-title']}>접수번호</span>
            {data.btnOrderNum}
          </div>
        )}

        {data.orderDate && (
          <div className={styles['list-info-item']}>
            <span className={styles['info-title']}>접수일자</span>
            <span className={styles['order-date']}>{data.orderDate}</span>
          </div>
        )}

        {data.orderStatus && (
          <div className={styles['list-info-item']}>
            <span className={styles['info-title']}>접수상태</span>
            <span className={styles['order-date']}>{data.orderStatus}</span>
          </div>
        )}
      </div>
      <div className={styles.restock}>
        <span className={styles.title}>입고안내</span>
        <span className={styles.desc}>
          입고 관련 안내 사항 입고 관련 안내 사항 입고 관련 안내 사항
        </span>
      </div>
    </>
  );
};
