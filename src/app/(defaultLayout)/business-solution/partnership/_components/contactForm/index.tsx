'use client';

import { useState } from 'react';

import { PolicyDialog } from '@/features/common/policyDialog';
import { Button } from '@/components/buttons/button';
import { IconButton } from '@/components/buttons/iconButton';
import { SearchCancelIcon } from '@/components/icons';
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

import styles from './ContactForm.module.scss';

export const ContactForm = () => {
  const [isOpenPolicyDialog, setIsOpenPolicyDialog] = useState(false);

  return (
    <>
      <HorizontalForm className={styles.form} columnGap="9rem">
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="type" width="10rem">
              문의 구분
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Select block placeholder="문의 구분을 선택해 주세요." invalid>
                  <SelectOption value="1">제휴 및 협찬 문의</SelectOption>
                  <SelectOption value="2">
                    Snow Peak Go 체험 프로그램
                  </SelectOption>
                  <SelectOption value="3">필드 워크숍</SelectOption>
                  <SelectOption value="4">캠핑오피스</SelectOption>
                  <SelectOption value="5">아웃도어 컨설팅</SelectOption>
                  <SelectOption value="6">리플렛 다운로드</SelectOption>
                </Select>
              </HorizontalFormField>
              <HorizontalFormMessage>
                문의 구분을 선택해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
          <HorizontalFormItem className={styles['hide-mob']}>
            <HorizontalFormLabel width="13rem"></HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField></HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name" width="10rem">
              이름
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="name"
                  block
                  placeholder="이름을 입력해 주세요."
                  invalid
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                이름을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="phone" width="13rem">
              휴대폰 번호 <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="phone"
                  block
                  placeholder="휴대폰 번호를 입력해 주세요."
                  invalid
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
                  id="email"
                  block
                  placeholder="이메일을 입력해 주세요. (abc@gmail.com)"
                  invalid
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                이메일을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="department" width="13rem">
              부서/직책 <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="department"
                  block
                  placeholder="부서 혹은 직책을 입력해 주세요."
                  invalid
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                부서 혹은 직책을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="company" width="10rem">
              기관/기업
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="company"
                  block
                  placeholder="기관 혹은 기업명을 입력해 주세요."
                  invalid
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                기관 혹은 기업명을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
          <HorizontalFormItem className={styles['hide-mob']}>
            <HorizontalFormLabel width="13rem"></HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField></HorizontalFormField>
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
                  id="title"
                  block
                  placeholder="제목을 입력해 주세요."
                  invalid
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
            <HorizontalFormLabel htmlFor="title" width="10rem">
              내용
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Textarea
                  id="title"
                  block
                  placeholder="내용을 입력해 주세요."
                  invalid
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
            <HorizontalFormLabel htmlFor="attach-file" width="10rem">
              첨부파일
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <span className={styles['attach-file']}>
                  <span className={styles['attach-file-list']}>
                    <span className={styles['attach-file-item']}>
                      첨부파일명.png
                      <IconButton
                        type="button"
                        className={styles['attach-file-remove']}
                      >
                        <SearchCancelIcon size="1.6rem" />
                      </IconButton>
                    </span>
                  </span>
                  <label className={styles['attach-file-trigger']}>
                    <input
                      id="attach-file"
                      type="file"
                      className={styles['attach-file-input']}
                    />
                    <span className={styles['attach-file-text']}>첨부하기</span>
                  </label>
                </span>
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
                    개인정보 수집 및 이용에 동의합니다.
                  </span>
                </Checkbox>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpenPolicyDialog(true);
                  }}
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
