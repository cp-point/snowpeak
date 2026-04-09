import { ContentHead } from '@/features/mypage/contentLayout';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { Button } from '@/components/buttons/button';
import { Form } from '@/components/inputs/form';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { FormAsterisk } from '@/components/inputs/form/FormAsterisk.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { FormMessage } from '@/components/inputs/form/FormMessage.ui';
import { TextField } from '@/components/inputs/textField';

import styles from './page.module.scss';

const Withdraw = () => {
  return (
    <SidebarLayout>
      <ContentHead className={styles['content-head']}>회원 탈퇴</ContentHead>
      <MypageContentHeader className={styles.header} />
      <div className={styles['content-wrap']}>
        <div className={styles.content}>
          <div className={styles['title-wrap']}>
            <h2 className={styles.title}>회원 탈퇴 정보를 확인해 주세요.</h2>
            <div className={styles.desc}>
              회원님의 정보를 안전하게 보호하기 위해 비밀번호를 다시 확인합니다.
              <br />
              회원 탈퇴를 신청하시면 해당 아이디는 즉시 탈퇴 처리되며,
              <br />
              기존 아이디로는 사용이 중지되어 새로운 아이디로만 재가입
              가능합니다.
              <br />
            </div>
          </div>
          <Form className={styles.form}>
            <FormItem>
              <FormLabel htmlFor="userId">
                아이디
                <FormAsterisk />
              </FormLabel>
              <FormField>
                <TextField
                  block
                  id="userId"
                  type="userId"
                  disabled
                  value="snowpeak12"
                />
              </FormField>
            </FormItem>
            <FormItem>
              <FormLabel htmlFor="password">
                현재 비밀번호
                <FormAsterisk />
              </FormLabel>
              <FormField>
                <TextField
                  block
                  id="password"
                  type="password"
                  placeholder="현재 비밀번호를 입력해 주세요."
                />
              </FormField>
              <FormMessage>현재 비밀번호를 입력해 주세요.</FormMessage>
            </FormItem>
            <FormItem>
              <FormLabel htmlFor="phone">
                휴대폰 번호
                <FormAsterisk />
              </FormLabel>
              <div className={styles['input-field']}>
                <div className={styles['text-field']}>
                  <FormField>
                    <TextField
                      block
                      id="phone"
                      defaultValue=""
                      disabled
                      placeholder="본인 인증을 진행해 주세요."
                    />
                  </FormField>
                </div>
                <Button variant="outline">본인 인증</Button>
              </div>
            </FormItem>
            <FormItem>
              <FormLabel htmlFor="reason">탈퇴 사유</FormLabel>
              <FormField>
                <TextField
                  block
                  id="reason"
                  type="reason"
                  placeholder="탈퇴사유를 입력해 주세요."
                  defaultValue=""
                />
              </FormField>
            </FormItem>

            <FormActions className={styles.actions}>
              <Button type="submit" size="large" color="gray">
                취소
              </Button>
              <Button type="submit" size="large">
                확인
              </Button>
            </FormActions>
          </Form>
        </div>
      </div>
    </SidebarLayout>
  );
};

export default Withdraw;
