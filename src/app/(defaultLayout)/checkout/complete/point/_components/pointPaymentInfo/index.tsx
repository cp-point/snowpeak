import { PointPaymentList } from '@/app/(defaultLayout)/checkout/complete/point/_components/pointPaymentList';
import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';

const paymentListItems = [
  {
    summary: { label: '총 상품 금액', value: '999,999SPpt' },
  },
  {
    summary: { label: '총 할인 금액', value: '-' },
  },
  {
    summary: { label: '총 결제 금액', value: '1,938,850SPpt' },
    details: [{ label: 'SPpt 결제', value: '1,938,850SPpt' }],
  },
];

export const PointPaymentInfo = () => {
  return (
    <>
      <CheckoutContentHeader>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>결제 정보</CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <PointPaymentList items={paymentListItems} />
    </>
  );
};
