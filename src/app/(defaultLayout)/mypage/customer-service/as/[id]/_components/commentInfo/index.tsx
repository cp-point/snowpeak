import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { DownloadIcon } from '@/components/icons';

import { ServiceInfoList } from '../serviceInfoList';
import styles from './CommentInfo.module.scss';

const infoItems = [
  { label: '담당자', value: '홍길동' },
  {
    label: 'AS 사진',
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
  {
    label: '수리내용',
    value:
      '수리내용수리내용수리내용수리내용수리내용수리내용수리내용수리내용수리내용수리내용',
  },
];

export const CommentInfo = () => {
  return (
    <div style={{ marginTop: '6rem' }}>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>담당자 코멘트</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <ServiceInfoList
        className={styles['info-list']}
        columns={1}
        labelWidth="12.8rem"
        items={infoItems}
      />
    </div>
  );
};
