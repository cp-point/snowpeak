'use client';

import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';
import { Form } from '@/components/inputs/form';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { FormMessage } from '@/components/inputs/form/FormMessage.ui';
import { TextField } from '@/components/inputs/textField';
import { TimerInput } from '@/components/inputs/timerInput';
import { TimerInputCount } from '@/components/inputs/timerInput/TimerInputCount.ui';
import { TimerInputInput } from '@/components/inputs/timerInput/TimerInputInput.ui';
import { MemberLayoutDescription } from '@/components/layouts/memberLayout/MemberLayoutDescription.ui';
import { MemberLayoutSubTitle } from '@/components/layouts/memberLayout/MemberLayoutSubTitle.ui';
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';
import { useTimer } from '@/libs/hooks/useTimer';

import styles from './page.module.scss';

const DormantPage = () => {
  const handleTimerComplete = () => {
    alert('인증 시간이 만료되었습니다. 다시 인증번호를 발송해주세요.');
  };

  const { formattedTime, start: startTimer } = useTimer({
    initialTime: 180,
    onExpire: handleTimerComplete,
  });

  return (
    <>
      <MemberLayoutTitle>휴면 계정 안내</MemberLayoutTitle>
      <MemberLayoutSubTitle>안녕하세요, 고객님!</MemberLayoutSubTitle>
      <MemberLayoutDescription>
        고객님의 계정은
        <br /> 1년 이상 로그인 기록이 없어 휴면 상태로 전환되었습니다.
        <br />
        휴대폰 인증을 통해 휴면 상태를 해제할 수 있습니다.
      </MemberLayoutDescription>
      <div className={styles['dormant-info-box']}>
        <div className={styles['dormant-info-item']}>
          <span>마지막 접속일</span>
          <span>|</span>
          <span>2023.01.01</span>
        </div>
        <div className={styles['dormant-info-item']}>
          <span>휴면 전환일</span>
          <span>|</span>
          <span>2024.01.01</span>
        </div>
      </div>
      <Form>
        <FormItem>
          <FormLabel htmlFor="name">이름</FormLabel>
          <FormField>
            <TextField
              id="name"
              placeholder="이름을 입력해 주세요."
              block
              invalid={true}
              size="large"
            />
          </FormField>
          <FormMessage>이름을 입력해 주세요.</FormMessage>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="phone">휴대폰 번호</FormLabel>
          <FormField className={styles['button-field']}>
            <TextField
              id="phone"
              placeholder="휴대폰 번호를 입력해 주세요."
              block
              invalid={true}
              size="large"
            />
            <Button variant="outline" onClick={startTimer} size="large">
              인증번호 발송
            </Button>
          </FormField>
          <FormMessage>휴대폰 번호를 입력해 주세요.</FormMessage>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="verification">인증번호</FormLabel>
          <FormField>
            <TimerInput>
              <TimerInputInput>
                <TextField
                  id="verification"
                  placeholder="인증번호를 입력해 주세요."
                  block
                  invalid={true}
                  disabled={true}
                  size="large"
                />
              </TimerInputInput>
              <TimerInputCount>{formattedTime}</TimerInputCount>
            </TimerInput>
          </FormField>
          <FormMessage>인증번호를 입력해 주세요.</FormMessage>
        </FormItem>
        <FormActions>
          <Button type="submit" size="large" block>
            확인
          </Button>
        </FormActions>
      </Form>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">계정 정보 없음</AlertDialogTitle>
            <AlertDialogDescription>
              일치하는 계정 정보가 없습니다.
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
            <AlertDialogTitle className="hide">인증번호 발송</AlertDialogTitle>
            <AlertDialogDescription>
              인증번호가 발송되었습니다.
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
              인증번호 발송 진행 요청
            </AlertDialogTitle>
            <AlertDialogDescription>
              인증번호 발송을 진행해 주세요.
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
              인증번호 불일치
            </AlertDialogTitle>
            <AlertDialogDescription>
              인증번호가 일치하지 않습니다.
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
            <AlertDialogTitle className="hide">휴면 해제 완료</AlertDialogTitle>
            <AlertDialogDescription>
              휴면 상태가 해제되었습니다.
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
    </>
  );
};

export default DormantPage;
