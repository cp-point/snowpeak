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
            <h2 className={styles.title}>
              회원 탈퇴를 위해 현재 비밀번호를 입력해 주세요.
            </h2>
            <div className={styles.desc}>
              회원님의 개인정보 보호를 위한 본인 확인 절차입니다.
            </div>
          </div>
          <Form>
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

            <FormActions className={styles.actions}>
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
