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
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { FormMessage } from '@/components/inputs/form/FormMessage.ui';
import { TextField } from '@/components/inputs/textField';
import { MemberLayoutActionBox } from '@/components/layouts/memberLayout/MemberLayoutActionBox.ui';
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';

import styles from './page.module.scss';

const LoginPage = () => {
  return (
    <>
      <MemberLayoutTitle>로그인</MemberLayoutTitle>
      <Form id="login-form">
        <FormItem className={styles['form-item']}>
          <FormLabel htmlFor="email" className="hide" aria-label="이메일">
            이메일
          </FormLabel>
          <FormField>
            <TextField
              id="email"
              type="email"
              placeholder="아이디"
              invalid={true}
              block
              size="large"
            />
          </FormField>
          <FormMessage>올바른 이메일을 입력해주세요</FormMessage>
        </FormItem>
        <FormItem className={styles['form-item']}>
          <FormLabel htmlFor="password" className="hide" aria-label="비밀번호">
            비밀번호
          </FormLabel>
          <FormField>
            <TextField
              id="password"
              type="password"
              placeholder="비밀번호"
              invalid={true}
              block
              size="large"
            />
          </FormField>
          <FormMessage>비밀번호는 8자 이상이어야 합니다</FormMessage>
        </FormItem>
      </Form>
      <MemberLayoutActionBox>
        <Button form="login-form" type="submit" size="large">
          로그인
        </Button>
        <Button color="gray" size="large">
          회원가입
        </Button>
      </MemberLayoutActionBox>
      <div className={styles['navigation-box']}>
        <TextButtonLink as="a" href="/login/find-id" color="gray" size="small">
          아이디 찾기
        </TextButtonLink>
        <span className={styles['text-divider']}>|</span>
        <TextButtonLink
          as="a"
          href="/login/find-password"
          color="gray"
          size="small"
        >
          비밀번호 찾기
        </TextButtonLink>
        <span className={styles['text-divider']}>|</span>
        <TextButtonLink
          as="a"
          href="/login/guest-orders"
          color="gray"
          size="small"
        >
          비회원 주문조회
        </TextButtonLink>
      </div>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">정보 불일치</AlertDialogTitle>
            <AlertDialogDescription>
              입력한 정보가 일치하지 않습니다.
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

export default LoginPage;
