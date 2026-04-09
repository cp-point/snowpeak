'use client';

import { useState } from 'react';

import { PolicyDialog } from '@/features/common/policyDialog';
import { Button } from '@/components/buttons/button';
import { Checkbox } from '@/components/inputs/checkbox';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormAsterisk } from '@/components/inputs/horizontalForm/HorizontalFormAsterisk.ui';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormLabel } from '@/components/inputs/horizontalForm/HorizontalFormLabel.ui';
import { HorizontalFormMessage } from '@/components/inputs/horizontalForm/HorizontalFormMessage.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { TextField } from '@/components/inputs/textField';

import styles from './CustomerInfoForm.module.scss';

const CustomerInfoForm = () => {
  const [isOpenPolicyDialog, setIsOpenPolicyDialog] = useState(false);

  return (
    <>
      <HorizontalForm className={styles.form}>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="customer-name" width="16rem">
              이름
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="customer-name"
                  type="text"
                  placeholder="홍길동"
                  className={styles['input-name']}
                  invalid={true}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                이름을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="customer-phone" width="16rem">
              휴대폰 번호
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="customer-phone"
                  type="text"
                  placeholder="010-1234-5678"
                  invalid={true}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                휴대폰 번호를 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="customer-email" width="16rem">
              이메일
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="customer-email"
                  type="text"
                  placeholder="이메일을 입력해 주세요. (abc@gmail.com)"
                  invalid={true}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                이메일을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="customer-address" width="16rem">
              주소
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <div className={styles['delivery-address']}>
                  <div className={styles['delivery-address-row']}>
                    <TextField
                      id="address"
                      type="text"
                      className={styles['input-address']}
                      readOnly
                      placeholder="주소"
                    />
                    <TextField
                      id="addressNumber"
                      type="text"
                      className={styles['input-address-number']}
                      readOnly
                      placeholder="우편번호"
                    />
                    <Button
                      variant="outline"
                      className={styles['address-button']}
                    >
                      검 색
                    </Button>
                  </div>
                  <div className={styles['delivery-address-row']}>
                    <TextField
                      id="addressDetail"
                      type="text"
                      placeholder="상세주소를 입력해 주세요."
                      className={styles['input-address-detail']}
                      invalid={true}
                    />
                  </div>
                </div>
              </HorizontalFormField>
              <HorizontalFormMessage>
                상세주소를 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel
              htmlFor="agree"
              width="16rem"
            ></HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <span className={styles.agree}>
                  <Checkbox
                    name="agree"
                    id="agree"
                    size="small"
                    className={styles['agree-checkbox']}
                  >
                    이용약관 및 개인정보 수집 및 이용에 모두 동의합니다.
                  </Checkbox>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpenPolicyDialog(true);
                    }}
                    aria-label="회원 제도 및 포인트 약관 안내"
                    className={styles['agree-button']}
                  >
                    자세히 보기
                  </button>
                </span>
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
      </HorizontalForm>
      <PolicyDialog
        open={isOpenPolicyDialog}
        onOpenChange={setIsOpenPolicyDialog}
      />
    </>
  );
};

export default CustomerInfoForm;
