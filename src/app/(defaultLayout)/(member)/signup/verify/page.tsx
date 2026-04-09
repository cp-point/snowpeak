'use client';

import { StepIndicator } from '@/features/signup/stepIndicator';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';
import { MemberLayoutActionBox } from '@/components/layouts/memberLayout/MemberLayoutActionBox.ui';
import { MemberLayoutDescription } from '@/components/layouts/memberLayout/MemberLayoutDescription.ui';
import { MemberLayoutSubTitle } from '@/components/layouts/memberLayout/MemberLayoutSubTitle.ui';
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';

const SignupVerifyPage = () => {
  return (
    <div>
      <MemberLayoutTitle>회원가입</MemberLayoutTitle>
      <StepIndicator currentStep={2} />
      <MemberLayoutSubTitle>휴대폰 본인인증</MemberLayoutSubTitle>
      <MemberLayoutDescription>
        회원가입을 위해 본인 명의의 휴대폰 인증을 진행해 주세요.
      </MemberLayoutDescription>
      <MemberLayoutActionBox>
        <Button block size="large">
          휴대폰 본인인증하기
        </Button>
      </MemberLayoutActionBox>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              이미 가입된 휴대폰 번호
            </AlertDialogTitle>
            <AlertDialogDescription>
              이미 가입되어 있는 휴대폰 번호입니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SignupVerifyPage;
