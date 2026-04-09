'use client';

import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';
import { TextButtonLink } from '@/components/buttons/textButton/TextButtonLink.ui';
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
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';
import { useTimer } from '@/libs/hooks/useTimer';

import styles from './page.module.scss';

const FindPasswordPage = () => {
  const handleTimerComplete = () => {
    alert('인증 시간이 만료되었습니다. 다시 인증번호를 발송해주세요.');
  };

  const { formattedTime, start: startTimer } = useTimer({
    initialTime: 180,
    onExpire: handleTimerComplete,
  });

  return (
    <>
      <MemberLayoutTitle className={styles.title}>
        비밀번호 찾기
      </MemberLayoutTitle>
      <MemberLayoutDescription className={styles.description}>
        회원가입 시 등록한 회원정보로
        <br />
        신규 비밀번호를 발급받을 수 있습니다.
      </MemberLayoutDescription>
      <Form>
        <FormItem>
          <FormLabel htmlFor="id">아이디</FormLabel>
          <FormField>
            <TextField
              id="id"
              placeholder="아이디를 입력해 주세요."
              block
              invalid={true}
              size="large"
            />
          </FormField>
          <FormMessage>아이디를 입력해 주세요.</FormMessage>
        </FormItem>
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
      <TextButtonLink
        href="/login"
        color="gray"
        className={styles['navigation-button']}
        size="small"
        variant="underline"
      >
        로그인 화면으로 돌아가기
      </TextButtonLink>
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
              인증번호 발송 요청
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
            <AlertDialogTitle className="hide">
              아이디 확인 요청
            </AlertDialogTitle>
            <AlertDialogDescription>
              아이디를 다시 확인해 주세요.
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

export default FindPasswordPage;
