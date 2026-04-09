import { InfoList } from '@/features/mypage/infoList';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';

const userItems = [
  { label: '주문자', value: '홍설희' },
  { label: '연락처', value: '010-1234-5678' },
  {
    label: '이메일',
    value: 'hongsnow@snowpeak.co.kr',
  },
];

export const CustomerInfo = () => {
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>주문자 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <InfoList columns="30rem 30rem auto" items={userItems} />
    </>
  );
};
