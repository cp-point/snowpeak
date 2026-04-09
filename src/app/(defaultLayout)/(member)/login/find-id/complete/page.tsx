import { Button } from '@/components/buttons/button';
import { MemberLayoutActionBox } from '@/components/layouts/memberLayout/MemberLayoutActionBox.ui';
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';

import styles from './page.module.scss';

const FindIdCompletePage = () => {
  return (
    <>
      <MemberLayoutTitle>아이디 찾기 완료</MemberLayoutTitle>
      <div className={styles['result-box']}>
        <span>
          고객님의 아이디는&nbsp;
          <br className="visible-mob" />
          <span className={styles['id-info']}>snowpeak12</span> 입니다.
        </span>
      </div>
      <MemberLayoutActionBox>
        <Button block size="large">
          로그인하러 가기
        </Button>
        <Button block color="gray" size="large">
          비밀번호 찾기
        </Button>
      </MemberLayoutActionBox>
    </>
  );
};

export default FindIdCompletePage;
