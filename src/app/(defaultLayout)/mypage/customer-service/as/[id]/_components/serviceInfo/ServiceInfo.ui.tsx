import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { DownloadIcon } from '@/components/icons';

import { ServiceInfoList } from '../serviceInfoList';
import styles from './ServiceInfo.module.scss';

const infoItems = [
  { label: '제품명', value: '랜드네스트돔S' },
  { label: '품명', value: 'SDE-259' },
  { label: '구매처', value: '스노우피크 온라인몰' },
  {
    label: '구매일',
    value: '2024.10.01',
  },
  {
    label: '발송구성품',
    value: '텐트',
  },
  {
    label: '요청사항',
    value: '수리',
  },
  {
    label: '의뢰내용',
    value: '텐트 찢어진 부분 사진 첨부드립니다.',
  },
  {
    label: '제품사진',
    value: (
      <>
        <div className={styles['download-wrap']}>
          <div className={styles.item}>
            <span className={styles.title}>현재포인트캡처1.png</span>
            <span className={styles.icon}>
              <DownloadIcon />
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.title}>현재포인트캡처2.png </span>
            <span className={styles.icon}>
              <DownloadIcon />
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.title}>현재포인트캡처3.png </span>
            <span className={styles.icon}>
              <DownloadIcon />
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.title}>현재포인트캡처4.png </span>
            <span className={styles.icon}>
              <DownloadIcon />
            </span>
          </div>
        </div>
      </>
    ),
  },
];

export const ServiceInfo = () => {
  return (
    <div style={{ marginTop: '6rem' }}>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>AS 제품 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <ServiceInfoList
        className={styles['info-list']}
        columns={1}
        labelWidth="14.8rem"
        items={infoItems}
      />
    </div>
  );
};
