import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { InfoList } from '@/components/list/infoList';

import styles from './EventJoinInfo.module.scss';

const infoItems = [
  { label: '필드 이벤트명', value: '2024 Snow Peak Way Premium' },
  {
    label: '신청기간',
    value: '2024.11.20~2024.11.22(2박 3일)',
  },
  {
    label: '이름',
    value: '홍설희',
  },
  {
    label: '연락처',
    value: '010-1234-5678',
  },
  {
    label: '참여인원',
    value: '4인(어른2, 어린이2)',
  },
  {
    label: '요청사항',
    value: '없음',
  },
];

export const EventJoinInfo = () => {
  return (
    <>
      <MypageContentHeader className={styles['content-header']}>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading className={styles['content-title']}>
            사전 접수 내역
          </MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <InfoList
        className={styles['info-list']}
        columns={1}
        labelWidth="12.8rem"
        items={infoItems}
      />
    </>
  );
};
