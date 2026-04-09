import { FeedbackForm } from '@/app/(defaultLayout)/customer-service/as/feedback/_components/feedbackForm';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';

import styles from './page.module.scss';

const FeedbackPage = () => {
  return (
    <>
      <Main>
        <MainContainer>
          <div className={styles.container}>
            <h2 className={styles.title}>
              유저 서비스에 대한
              <br className="visible-mob" /> 만족도를 남겨주세요.
            </h2>
            <p className={styles['sub-title']}>
              유저 서비스 만족도 및 다양한 의견을 수렴하기 위해
              <br className="visible-mob" /> 설문조사를 실시하고 있습니다
            </p>
            <FeedbackForm id="feedback-form" />
          </div>
        </MainContainer>
      </Main>

      {/* 중복 참여 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle>이미 참여하신 설문입니다.</AlertDialogTitle>
            <AlertDialogDescription>
              참여해 주셔서 감사합니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>홈으로</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 참여 기간 종료 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              설문 참여 기간 종료
            </AlertDialogTitle>
            <AlertDialogDescription>
              설문 참여 기간이 종료되었습니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 미입력 항목 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              미입력 항목 알림
            </AlertDialogTitle>
            <AlertDialogDescription>
              모든 문항을 작성 후 제출해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 접수 성공 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              서비스 접수 성공
            </AlertDialogTitle>
            <AlertDialogDescription>제출되었습니다.</AlertDialogDescription>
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

export default FeedbackPage;
