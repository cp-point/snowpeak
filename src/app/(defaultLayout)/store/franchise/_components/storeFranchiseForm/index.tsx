'use client';

import { useState } from 'react';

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

import styles from './StoreFranchiseForm.module.scss';

const locationData = [
  {
    id: 'all',
    label: '전체',
  },
  {
    id: 'gangwon',
    label: '강원',
  },
  {
    id: 'gyeonggi',
    label: '경기',
  },
  {
    id: 'gyeongnam',
    label: '경남',
  },
  {
    id: 'gwangju',
    label: '광주',
  },
  {
    id: 'daegu',
    label: '대구',
  },
  {
    id: 'daejeon',
    label: '대전',
  },
  {
    id: 'busan',
    label: '부산',
  },
  {
    id: 'seoul',
    label: '서울',
  },
  {
    id: 'ulsan',
    label: '울산',
  },
  {
    id: 'incheon',
    label: '인천',
  },
  {
    id: 'jeonnam',
    label: '전남',
  },
  {
    id: 'jeonbuk',
    label: '전북',
  },
  {
    id: 'jeju',
    label: '제주',
  },
  {
    id: 'chungnam',
    label: '충남',
  },
  {
    id: 'chungbuk',
    label: '충북',
  },
];

export const StoreFranchiseForm = () => {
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
                  type="number"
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
              희망 지역
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Select
                  block
                  placeholder="희망 지역을 선택해 주세요."
                  invalid={true}
                >
                  {locationData.map(location => (
                    <SelectOption key={location.id} value={location.id}>
                      {location.label}
                    </SelectOption>
                  ))}
                </Select>
              </HorizontalFormField>
              <HorizontalFormMessage>
                희망 지역을 선택해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="budget" width="10rem">
              예산
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="budget"
                  type="text"
                  placeholder="예산을 입력해 주세요."
                  maxLength={30}
                  invalid={true}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                예산을 입력해 주세요.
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
            <HorizontalFormLabel htmlFor="condition" width="10rem">
              매장 조건
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Textarea
                  id="condition"
                  block
                  placeholder="매장 조건을 입력해 주세요."
                  maxLength={500}
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="guarantee" width="10rem">
              담보 조건
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Textarea
                  id="guarantee"
                  block
                  placeholder="담보 조건을 입력해 주세요."
                  maxLength={500}
                />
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
