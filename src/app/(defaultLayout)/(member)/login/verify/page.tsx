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

import styles from './page.module.scss';

const VerifyPage = () => {
  return (
    <>
      <MemberLayoutTitle>
        <span className="visible-pc">본인인증을 진행해 주세요.</span>
        <span className="visible-mob">
          본인인증을
          <br />
          진행해 주세요.
        </span>
      </MemberLayoutTitle>
      <MemberLayoutSubTitle>안녕하세요, 고객님!</MemberLayoutSubTitle>
      <MemberLayoutDescription>
        <p className={styles['description-content']}>
          스노우피크코리아 회원정책 변경에 따라
          <br />
          로그인 시 처음 1회 본인인증이 필요합니다.
          <br />
          소중한 정보를 안전하게 보호하고,
          <br />
          더욱 편리한 서비스 이용을 위해
          <br className="visible-mob" />
          인증 절차를 진행해 주세요.
        </p>
        <p className={styles['description-content']}>
          여러 개의 계정을 보유하신 경우,
          <br />
          앞으로 사용할 계정에서 본인인증을 진행해 주세요.
          <br />
          본인인증은 한 번만 가능하며,
          <br />
          동일한 정보로 다른 계정에서 인증을 시도하면
          <br />
          해당 계정은 이용이 제한됩니다.
        </p>
      </MemberLayoutDescription>
      <MemberLayoutActionBox>
        <Button size="large" block>
          휴대폰 본인인증하기
        </Button>
      </MemberLayoutActionBox>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">본인인증 완료</AlertDialogTitle>
            <AlertDialogDescription>
              본인인증이 완료되었습니다.
              <br />
              보안을 위해 다시 로그인을 해주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              본인인증이 완료된 계정
            </AlertDialogTitle>
            <AlertDialogDescription>
              이미 해당 정보로 본인인증이
              <br />
              완료된 계정이 존재합니다.
              <br />
              현재 계정은 이용이 제한됩니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">이용 제한 안내</AlertDialogTitle>
            <AlertDialogDescription>
              해당 계정은 본인인증 정책에 따라
              <br />
              이용이 제한되었습니다.
              <br />
              문의사항은 고객센터로 연락 바랍니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              계정 정보 불일치
            </AlertDialogTitle>
            <AlertDialogDescription>
              기존 계정 정보와 일치하지 않습니다.
              <br />
              기존에 등록된 휴대폰 번호로
              <br />
              본인인증을 시도해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default VerifyPage;
