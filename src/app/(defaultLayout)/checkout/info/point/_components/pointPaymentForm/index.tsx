'use client';

import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { PaymentMethodList } from '@/components/list/paymentMethodList';
import { PaymentMethodListPoint } from '@/components/list/paymentMethodList/PaymentMethodListPoint.ui';
import { List } from '@/components/typography/list';
import { ListItem } from '@/components/typography/list/ListItem.ui';

import styles from './PointPaymentForm.module.scss';

export const PointPaymentForm = () => {
  return (
    <>
      <CheckoutContentHeader>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>
            결제 수단 선택
          </CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <HorizontalForm
        id="payment-form"
        rowGap="3rem"
        columnGap="0"
        className={styles['horizontal-form']}
        onSubmit={event => {
          const formData = new FormData(event.target as HTMLFormElement);
          console.log(' formData: ', formData);
          const paymentMethod = formData.get('paymentMethod');
          console.log(' paymentMethod: ', paymentMethod);
          event.preventDefault();
        }}
      >
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormContent>
              <HorizontalFormField>
                <PaymentMethodList>
                  <PaymentMethodListPoint
                    name="paymentMethod"
                    id="point"
                    value="point"
                    defaultChecked
                  />
                </PaymentMethodList>
                <span className={styles['point-info']}>
                  <span className={styles['point-info-title']}>보유 :</span>
                  <span className={styles['point-info-content']}>
                    999,999
                    <span className={styles['point-info-unit']}>SPpt</span>
                  </span>
                </span>
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
      </HorizontalForm>
      <h3 className={styles['text-heading']}>결제 안내</h3>
      <List type="hyphen" size={1} color="700">
        <ListItem>
          - 보유 SPpt가 최소 1,000SPpt 이상 보유 시 사용 가능합니다.
        </ListItem>
        <ListItem>
          - 포인트 상품은 주문 금액 전액을 보유 SPpt로만 결제 가능합니다.
        </ListItem>
      </List>
    </>
  );
};
