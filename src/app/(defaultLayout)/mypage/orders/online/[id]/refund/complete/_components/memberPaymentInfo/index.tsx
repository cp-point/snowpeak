import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';

import { MemberPaymentList } from '../memberPaymentList';

const paymentListItems = [
  {
    summary: { label: '총 상품 금액', value: '150,000원' },
  },
  {
    summary: { label: '총 할인 금액', value: '999,999원' },
  },
  {
    summary: { label: '총 결제 금액', value: '193,885원' },
    details: [{ label: '삼성카드 / 일시불', value: '1,938,850원' }],
  },
];

export const MemberPaymentInfo = () => {
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>결제 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <MemberPaymentList items={paymentListItems} />
    </>
  );
};
