import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormAsterisk } from '@/components/inputs/horizontalForm/HorizontalFormAsterisk.ui';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormLabel } from '@/components/inputs/horizontalForm/HorizontalFormLabel.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { TextField } from '@/components/inputs/textField';

import styles from './GuestUserInfoForm.module.scss';

export const GuestUserInfoForm = () => {
  return (
    <>
      <CheckoutContentHeader className={styles['content-header']}>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>
            주문자 정보
          </CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <HorizontalForm
        rowGap="3rem"
        columnGap="0"
        className={styles['guest-user-info-form']}
      >
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name" width="12.8rem">
              고객명
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="name"
                  className={styles['input-name']}
                  readOnly
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="tell" width="12.8rem">
              연락처
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="tell"
                  className={styles['input-tell']}
                  readOnly
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="email" width="12.8rem">
              이메일
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  type="email"
                  id="email"
                  placeholder="이메일을 입력해 주세요. (abc@gmail.com)"
                  className={styles['input-email']}
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
      </HorizontalForm>
    </>
  );
};
