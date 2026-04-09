'use client';

import { useState } from 'react';

import { InquiryUpload } from '@/app/(defaultLayout)/customer-service/inquiry/_components/inquiryUpload';
import { PolicyDialog } from '@/features/common/policyDialog';
import { Button } from '@/components/buttons/button';
import { Checkbox } from '@/components/inputs/checkbox';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormAsterisk } from '@/components/inputs/horizontalForm/HorizontalFormAsterisk.ui';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormLabel } from '@/components/inputs/horizontalForm/HorizontalFormLabel.ui';
import { HorizontalFormMessage } from '@/components/inputs/horizontalForm/HorizontalFormMessage.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';

import styles from './InquiryForm.module.scss';

const uploadedFiles = [
  '/@dummy/img/product.png',
  '/@dummy/img/product-2.png',
  '/@dummy/img/product-3.png',
];

export const InquiryForm = () => {
  const [isOpenPolicyDialog, setIsOpenPolicyDialog] = useState(false);

  return (
    <>
      <HorizontalForm className={styles.form} columnGap="9rem">
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name" width="10rem">
              이름
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="name"
                  type="text"
                  placeholder="이름을 입력해 주세요."
                  invalid={true}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                이름을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="phone" width="13rem">
              휴대폰 번호
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="phone"
                  type="text"
                  placeholder="휴대폰 번호를 입력해 주세요."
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
            <HorizontalFormLabel htmlFor="email" width="10rem">
              이메일
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="email"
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
          <HorizontalFormItem>
            <HorizontalFormLabel width="13rem">
              문의 유형
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Select
                  block
                  placeholder="문의유형을 선택해 주세요."
                  invalid={true}
                >
                  <SelectOption value="1">회원/등급/포인트</SelectOption>
                  <SelectOption value="2">주문/결제</SelectOption>
                  <SelectOption value="3">취소/교환/반품</SelectOption>
                  <SelectOption value="4">배송</SelectOption>
                  <SelectOption value="5">캠프필드 예약</SelectOption>
                  <SelectOption value="6">필드 이벤트</SelectOption>
                  <SelectOption value="7">기타</SelectOption>
                </Select>
              </HorizontalFormField>
              <HorizontalFormMessage>
                문의유형을 선택해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="title" width="10rem">
              제목
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="title"
                  type="text"
                  placeholder="제목을 입력해 주세요."
                  maxLength={50}
                  invalid={true}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                제목을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="content" width="10rem">
              내용
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Textarea
                  id="content"
                  block
                  placeholder="내용을 입력해 주세요."
                  maxLength={500}
                  invalid={true}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                내용을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel width="10rem">첨부파일</HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <HorizontalFormField>
                  <InquiryUpload data={uploadedFiles} />
                </HorizontalFormField>
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormContent>
              <HorizontalFormField className={styles.agreement}>
                <Checkbox id="damage">
                  <span className={styles['agreement-label']}>
                    이용약관 및 개인정보 수집 및 이용에 모두 동의합니다.
                  </span>
                </Checkbox>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpenPolicyDialog(true);
                  }}
                  aria-label="회원 제도 및 포인트 약관 안내"
                  className={styles['policy-trigger']}
                >
                  자세히 보기
                </button>
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <FormActions className={styles.actions}>
          <Button size="large" type="submit">
            등록하기
          </Button>
        </FormActions>
      </HorizontalForm>

      <PolicyDialog
        open={isOpenPolicyDialog}
        onOpenChange={setIsOpenPolicyDialog}
      />
    </>
  );
};
