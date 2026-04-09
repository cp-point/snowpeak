'use client';

import { CampfieldContentHeader } from '@/features/campfield/campfieldContentHeader';
import { CampfieldContentHeaderHeading } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderHeading.ui';
import { CampfieldContentHeaderLeft } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderLeft.ui';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { PaymentMethodList } from '@/components/list/paymentMethodList';
import { PaymentMethodListAccount } from '@/components/list/paymentMethodList/PaymentMethodListAccount.ui';
import { PaymentMethodListCredit } from '@/components/list/paymentMethodList/PaymentMethodListCredit.ui';
import { List } from '@/components/typography/list';
import { ListItem } from '@/components/typography/list/ListItem.ui';

import styles from './PaymentForm.module.scss';

export const PaymentForm = () => {
  return (
    <>
      <CampfieldContentHeader>
        <CampfieldContentHeaderLeft>
          <CampfieldContentHeaderHeading>
            결제 수단 선택
          </CampfieldContentHeaderHeading>
        </CampfieldContentHeaderLeft>
      </CampfieldContentHeader>
      <div className={styles['payment-form']}>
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
                    <PaymentMethodListCredit
                      name="paymentMethod"
                      id="credit"
                      value="credit"
                      defaultChecked
                    />
                    <PaymentMethodListAccount
                      name="paymentMethod"
                      id="account"
                      value="account"
                    />
                  </PaymentMethodList>
                </HorizontalFormField>
              </HorizontalFormContent>
            </HorizontalFormItem>
          </HorizontalFormRow>
        </HorizontalForm>
        <h3 className={styles['text-heading']}>결제 안내</h3>
        <List type="hyphen" size={1} color="700">
          <ListItem>
            - 계좌이체 결제 시, 고객님의 계좌에서 즉시 이체 처리됩니다.
          </ListItem>
          <ListItem>
            - 은행별 시스템 점검 시간에 따라 이체가 지연될 수 있으니, 이용하시는
            은행의 점검 시간을 확인해 주세요.
          </ListItem>
        </List>
      </div>
    </>
  );
};
