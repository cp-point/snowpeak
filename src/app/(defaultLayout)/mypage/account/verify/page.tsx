import { ContentHead } from '@/features/mypage/contentLayout';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { Button } from '@/components/buttons/button';
import { PadlockIcon } from '@/components/icons';
import { Form } from '@/components/inputs/form';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { FormAsterisk } from '@/components/inputs/form/FormAsterisk.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { FormMessage } from '@/components/inputs/form/FormMessage.ui';
import { TextField } from '@/components/inputs/textField';

import styles from './page.module.scss';

const Verify = () => {
  return (
    <SidebarLayout showTabs={true}>
      <ContentHead className={styles['content-head']}>
        회원 정보 관리
      </ContentHead>
      <MypageContentHeader className={styles.header} />
      <div className={styles['content-wrap']}>
        <div className={styles.content}>
          <PadlockIcon className={styles.padlock} />
          <p className={styles.title}>
            회원정보를 변경하시려면 현재 비밀번호를 입력해 주세요.
          </p>
          <p className={styles.desc}>
            회원님의 개인정보 보호를 위한 본인 확인 절차입니다.
          </p>
          <Form className={styles.form}>
            <FormItem>
              <FormLabel htmlFor="userId">
                아이디 <FormAsterisk />
              </FormLabel>
              <FormField>
                <TextField value="snowpeak12" disabled block />
              </FormField>
            </FormItem>
            <FormItem>
              <FormLabel htmlFor="password">
                현재 비밀번호 <FormAsterisk />
              </FormLabel>
              <FormField>
                <TextField
                  placeholder="현재 비밀번호를 입력해 주세요."
                  invalid
                  block
                />
              </FormField>
              <FormMessage>현재 비밀번호를 입력해 주세요.</FormMessage>
            </FormItem>
            <FormActions>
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

export default Verify;
