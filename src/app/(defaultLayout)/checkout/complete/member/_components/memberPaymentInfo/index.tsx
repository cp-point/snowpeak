import { MemberPaymentList } from '@/app/(defaultLayout)/checkout/complete/member/_components/memberPaymentList';
import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';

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
      <CheckoutContentHeader>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>결제 정보</CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <MemberPaymentList items={paymentListItems} />
    </>
  );
};
