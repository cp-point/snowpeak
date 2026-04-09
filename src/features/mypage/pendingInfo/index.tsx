import { PointPaymentList } from '@/app/(defaultLayout)/mypage/orders/online/[id]/return/_components/pointPaymentList';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';

const paymentListItems = [
  {
    summary: { label: '결제 금액', value: '1,938,850원' },
    details: [
      { label: '상품 금액', value: '999,999원' },
      { label: '배송비', value: '0원' },
      { label: '할인 금액', value: '0원' },
    ],
  },
  {
    summary: { label: '차감 금액', value: '0원' },
    details: [{ label: '배송비', value: '0원' }],
  },
  {
    summary: { label: '환불 금액', value: '1,938,850원' },
    details: [
      { label: '신용/체크카드 환불', value: '1,938,850원' },
      { label: 'SPpt 환불', value: '20,000 SPpt' },
    ],
  },
];

export const PendingInfo = () => {
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>
            환불 예정 정보
          </MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <PointPaymentList items={paymentListItems} />
    </>
  );
};
