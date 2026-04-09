import Link from 'next/link';

import styles from './ReservationInfo.module.scss';

export interface ReservationInfoItem {
  reservationDate?: string;
  btnReservationNum?: string;
}

export interface ReservationInfoItemProps {
  data: ReservationInfoItem;
}

export const ReservationInfo = ({ data }: ReservationInfoItemProps) => {
  return (
    <div className={styles['list-info']}>
      {data.reservationDate && (
        <div className={styles['list-info-item']}>
          <span className={styles['info-title']}>예약일자</span>
          <span className={styles.date}>{data.reservationDate}</span>
        </div>
      )}

      {data.btnReservationNum && (
        <div className={styles['list-info-item']}>
          <span className={styles['info-title']}>예약번호</span>
          <Link href="/" className={styles['btn-num']}>
            {data.btnReservationNum}
          </Link>
        </div>
      )}
    </div>
  );
};
