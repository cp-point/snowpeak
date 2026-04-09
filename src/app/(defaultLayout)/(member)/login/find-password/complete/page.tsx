import { Button } from '@/components/buttons/button';
import { MemberLayoutActionBox } from '@/components/layouts/memberLayout/MemberLayoutActionBox.ui';
import { MemberLayoutDescription } from '@/components/layouts/memberLayout/MemberLayoutDescription.ui';
import { MemberLayoutSubTitle } from '@/components/layouts/memberLayout/MemberLayoutSubTitle.ui';
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';

const FindPasswordCompletePage = () => {
  return (
    <>
      <MemberLayoutTitle>비밀번호 찾기 완료</MemberLayoutTitle>
      <MemberLayoutSubTitle>
        고객님의 휴대폰 번호로
        <br />
        신규 비밀번호를 전송하였습니다.
      </MemberLayoutSubTitle>
      <MemberLayoutDescription>
        신규 발급된 비밀번호는 임시 비밀번호이므로
        <br />
        마이페이지에서 비밀번호 변경 후 이용해 주세요.
      </MemberLayoutDescription>
      <MemberLayoutActionBox>
        <Button block size="large">
          로그인하러 가기
        </Button>
      </MemberLayoutActionBox>
    </>
  );
};

export default FindPasswordCompletePage;
