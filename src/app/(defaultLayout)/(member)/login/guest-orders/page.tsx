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
import { MemberLayoutDescription } from '@/components/layouts/memberLayout/MemberLayoutDescription.ui';
import { MemberLayoutTitle } from '@/components/layouts/memberLayout/MemberLayoutTitle.ui';

import styles from './page.module.scss';

const GuestOrdersPage = () => {
  return (
    <>
      <MemberLayoutTitle className={styles.title}>
        비회원 주문조회
      </MemberLayoutTitle>
      <MemberLayoutDescription className={styles.description}>
        <span>
          주문번호와 본인명의 휴대폰 인증을 통해 주문내역을 조회할 수 있습니다.
        </span>
      </MemberLayoutDescription>
      <Form>
        <FormItem>
          <FormLabel htmlFor="orderNumber">주문번호</FormLabel>
          <FormField>
            <TextField
              id="orderNumber"
              placeholder="주문번호를 입력해 주세요."
              block
              invalid={true}
              size="large"
            />
          </FormField>
          <FormMessage>주문번호를 입력해 주세요.</FormMessage>
        </FormItem>
        <FormActions>
          <Button type="submit" size="large" block>
            휴대폰 본인인증하기
          </Button>
        </FormActions>
      </Form>
      <div className={styles['navigation-box']}>
        <TextButtonLink
          href="/login"
          color="gray"
          className={styles['navigation-button']}
          size="small"
          variant="underline"
        >
          로그인 화면으로 돌아가기
        </TextButtonLink>
      </div>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">주문 정보 없음</AlertDialogTitle>
            <AlertDialogDescription>
              일치하는 주문 정보가 없습니다.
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
              주문번호 확인 요청
            </AlertDialogTitle>
            <AlertDialogDescription>
              주문번호를 다시 확인해 주세요.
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

export default GuestOrdersPage;
