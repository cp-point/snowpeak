import { Button } from '@/components/buttons/button';

import { VerifyLayout } from './_components/verifyLayout';
import { VerifyLayoutActionBox } from './_components/verifyLayout/VerifyLayoutActionBox.ui';
import { VerifyLayoutDescription } from './_components/verifyLayout/VerifyLayoutDescription.ui';
import { VerifyLayoutSubTitle } from './_components/verifyLayout/VerifyLayoutSubTitle.ui';
import { VerifyLayoutTitle } from './_components/verifyLayout/VerifyLayoutTitle.ui';

const CheckoutVerify = () => {
  return (
    <VerifyLayout>
      <VerifyLayoutTitle>
        본인인증을 <br className="visible-mob" /> 진행해 주세요.
      </VerifyLayoutTitle>
      <VerifyLayoutSubTitle>안녕하세요, 고객님!</VerifyLayoutSubTitle>
      <VerifyLayoutDescription>
        비회원 주문결제 시 본인인증이 필요합니다. <br />
        소중한 정보를 안전하게 보호하고, <br />
        더욱 편리한 서비스 이용을 위해 인증 절차를 진행해 주세요.
      </VerifyLayoutDescription>
      <VerifyLayoutActionBox>
        <Button size="large" block>
          휴대폰 본인인증하기
        </Button>
      </VerifyLayoutActionBox>
    </VerifyLayout>
  );
};

export default CheckoutVerify;
