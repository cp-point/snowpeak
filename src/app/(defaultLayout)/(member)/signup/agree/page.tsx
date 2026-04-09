'use client';

import { useState } from 'react';

import { PointMembershipDialog } from '@/features/common/pointMembershipDialog';
import { PolicyDialog } from '@/features/common/policyDialog';
import { TermsDialog } from '@/features/common/termsDialog';
import { StepIndicator } from '@/features/signup/stepIndicator';
import { AgreeForm } from '@/components/agreeForm';
import { AgreeFormAll } from '@/components/agreeForm/AgreeFormAll.ui';
import { AgreeFormDescription } from '@/components/agreeForm/AgreeFormDescription.ui';
import { AgreeFormDivider } from '@/components/agreeForm/AgreeFormDivider.ui';
import { AgreeFormField } from '@/components/agreeForm/AgreeFormField.ui';
import { AgreeFormItem } from '@/components/agreeForm/AgreeFormItem.ui';
import { AgreeFormLabel } from '@/components/agreeForm/AgreeFormLabel.ui';
import { AgreeFormList } from '@/components/agreeForm/AgreeFormList.ui';
import { Button } from '@/components/buttons/button';
import { Arrow } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { MemberLayoutActionBox } from '@/components/layouts/memberLayout/MemberLayoutActionBox.ui';
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';

import styles from './page.module.scss';

const SignupAgreePage = () => {
  const [isOpenPointMembershipDialog, setIsOpenPointMembershipDialog] =
    useState(false);
  const [isOpenPolicyDialog, setIsOpenPolicyDialog] = useState(false);
  const [isOpenTermsDialog, setIsOpenTermsDialog] = useState(false);

  return (
    <div>
      <MemberLayoutTitle>회원가입</MemberLayoutTitle>
      <StepIndicator currentStep={1} />
      <AgreeForm>
        <AgreeFormAll>
          <AgreeFormItem>
            <Checkbox>모든 약관 동의</Checkbox>
            <AgreeFormDescription>
              아래 모든 약관을 확인하였으며,
              <br className="visible-mob" />
              전체 약관에 동의합니다.
            </AgreeFormDescription>
          </AgreeFormItem>
        </AgreeFormAll>
        <AgreeFormList className={styles['agree-form-list']}>
          <AgreeFormItem>
            <Checkbox>[필수] 이용약관 동의</Checkbox>
            <button
              type="button"
              onClick={() => {
                setIsOpenTermsDialog(true);
              }}
              aria-label="이용약관 안내"
            >
              <Arrow direction="right" />
            </button>
          </AgreeFormItem>
          <AgreeFormItem>
            <Checkbox>[필수] 개인정보 수집 및 이용 동의</Checkbox>
            <button
              type="button"
              onClick={() => {
                setIsOpenPolicyDialog(true);
              }}
              aria-label="개인정보 수집 및 이용 안내"
            >
              <Arrow direction="right" />
            </button>
          </AgreeFormItem>
          <AgreeFormItem>
            <Checkbox>[필수] 회원 제도 및 포인트 약관 동의</Checkbox>
            <button
              type="button"
              onClick={() => {
                setIsOpenPointMembershipDialog(true);
              }}
              aria-label="회원 제도 및 포인트 약관 안내"
            >
              <Arrow direction="right" />
            </button>
          </AgreeFormItem>
          <AgreeFormItem>
            <Checkbox>[선택] 마케팅 및 광고성 정보 수신 동의</Checkbox>
            <AgreeFormDescription>
              수신 동의 시 다양한 이벤트 소식을
              <br className="visible-mob" />
              받아보실 수 있습니다.
            </AgreeFormDescription>
            <div className={styles['sub-agree-list']}>
              <Checkbox size="small">SMS 수신</Checkbox>
              <Checkbox size="small">DM 수신</Checkbox>
              <Checkbox size="small">이메일 수신</Checkbox>
            </div>
          </AgreeFormItem>
          <AgreeFormDivider />
          <AgreeFormItem>
            <AgreeFormLabel htmlFor="store">자주 방문하는 매장</AgreeFormLabel>
            <AgreeFormField>
              <Select
                block
                placeholder="자주 방문하는 매장을 선택해 주세요."
                size="medium"
              >
                <SelectOption value="store1">매장1</SelectOption>
                <SelectOption value="store2">매장2</SelectOption>
                <SelectOption value="store3">매장3</SelectOption>
              </Select>
            </AgreeFormField>
          </AgreeFormItem>
        </AgreeFormList>
      </AgreeForm>
      <MemberLayoutActionBox>
        <Button block size="large" color="gray">
          이전
        </Button>
        <Button block size="large">
          다음
        </Button>
      </MemberLayoutActionBox>
      <PointMembershipDialog
        open={isOpenPointMembershipDialog}
        onOpenChange={setIsOpenPointMembershipDialog}
      />
      <PolicyDialog
        open={isOpenPolicyDialog}
        onOpenChange={setIsOpenPolicyDialog}
      />
      <TermsDialog
        open={isOpenTermsDialog}
        onOpenChange={setIsOpenTermsDialog}
      />
    </div>
  );
};

export default SignupAgreePage;
