import { StepIndicator } from '@/features/signup/stepIndicator';
import { Button } from '@/components/buttons/button';
import { MemberLayoutActionBox } from '@/components/layouts/memberLayout/MemberLayoutActionBox.ui';
import { MemberLayoutDescription } from '@/components/layouts/memberLayout/MemberLayoutDescription.ui';
import { MemberLayoutSubTitle } from '@/components/layouts/memberLayout/MemberLayoutSubTitle.ui';
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';

const SignupCompletePage = () => {
  return (
    <div>
      <MemberLayoutTitle>회원가입</MemberLayoutTitle>
      <StepIndicator currentStep={4} />
      <MemberLayoutSubTitle>
        스노우피크코리아에 오신 걸 환영합니다!
      </MemberLayoutSubTitle>
      <MemberLayoutDescription>
        회원가입이 완료되었습니다.
        <br />
        로그인 후 스노우피크를 이용해 보세요.
      </MemberLayoutDescription>
      <MemberLayoutActionBox>
        <Button block size="large">
          로그인하러 가기
        </Button>
      </MemberLayoutActionBox>
    </div>
  );
};

export default SignupCompletePage;
