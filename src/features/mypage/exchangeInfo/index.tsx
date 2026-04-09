import { InfoList } from '@/features/mypage/infoList';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';

const returnItems = [
  { label: '받는 분', value: '홍설희' },
  { label: '연락처', value: '010-1234-5678' },
  {
    label: '주소',
    value: '부산 강서구 녹산산단382로14번가길 29(송정동) 1층 미금기업',
  },
  {
    label: '배송 메세지',
    value: '배송 전 연락부탁드립니다. 지정일 맞춰서 할 수 있는지 확인하려고요.',
  },
];

export const ExchangeInfo = () => {
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>
            교환 회수지 정보
          </MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <InfoList columns="18rem 18rem auto 30rem" items={returnItems} />
    </>
  );
};
