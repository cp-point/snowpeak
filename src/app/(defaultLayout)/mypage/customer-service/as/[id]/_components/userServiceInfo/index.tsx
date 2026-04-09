import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';

import { ServiceInfoList } from '../serviceInfoList';
import styles from './userServiceInfo.module.scss';

const infoItems = [
  { label: '이름', value: '홍설희' },
  { label: '휴대폰 번호', value: '010-1234-5678' },
  {
    label: '메일',
    value: 'hongsnow@snowpeak.co.kr',
  },
  {
    label: '주소',
    value: '부산 강서구 녹산산단382로14번가길 29(송정동) 1층 미금기업',
  },
];

export const UserServiceInfo = () => {
  return (
    <div style={{ marginTop: '6rem' }}>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>접수자 정보</MypageContentHeaderHeading>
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
