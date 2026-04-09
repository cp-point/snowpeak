import { GuestPaymentList } from '@/app/(defaultLayout)/checkout/complete/guest/_components/guestPaymentList';
import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';

const paymentListItems = [
  {
    summary: { label: '총 상품 금액', value: '999,999원' },
  },
  {
    summary: { label: '총 할인 금액', value: '999,999원' },
  },
  {
    summary: { label: '총 결제 금액', value: '1,938,850원' },
    details: [{ label: '삼성카드 / 일시불', value: '1,938,850원' }],
  },
];

export const GuestPaymentInfo = () => {
  return (
    <>
      <CheckoutContentHeader>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>결제 정보</CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <GuestPaymentList items={paymentListItems} />
    </>
  );
};
