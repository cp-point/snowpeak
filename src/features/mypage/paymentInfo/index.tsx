import { PointPaymentList } from '@/app/(defaultLayout)/mypage/orders/online/[id]/return/_components/pointPaymentList';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';

const paymentListItems = [
  {
    summary: { label: '총 상품 금액', value: '999,999원' },
    details: [
      { label: '상품 금액', value: '999,999원' },
      { label: '배송비', value: '0원' },
    ],
  },
  {
    summary: { label: '총 할인 금액', value: '999,999원' },
    details: [
      { label: '상품 할인', value: '243,500원' },
      { label: 'SPpt 사용', value: '20,000SPpt' },
    ],
  },
  {
    summary: { label: '총 결제 금액', value: '1,938,850원' },
    details: [
      { label: '적립 예정 SPpt', value: '152,355SPpt' },
      { label: '추가 적립 SPpt', value: '152,355SPpt' },
      { label: '적립 예정 LVpt', value: '152,355LVpt' },
    ],
  },
];

export const OrderPaymentInfo = () => {
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>결제 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <PointPaymentList items={paymentListItems} />
    </>
  );
};
