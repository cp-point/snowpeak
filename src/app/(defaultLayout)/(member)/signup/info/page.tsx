'use client';

import { StepIndicator } from '@/features/signup/stepIndicator';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';
import { Datepicker } from '@/components/inputs/datepicker';
import { Form } from '@/components/inputs/form';
import { FormAsterisk } from '@/components/inputs/form/FormAsterisk.ui';
import { FormDescription } from '@/components/inputs/form/FormDescription.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { FormMessage } from '@/components/inputs/form/FormMessage.ui';
import { Radio } from '@/components/inputs/radio';
import { RadioGroup } from '@/components/inputs/radio/RadioGroup.ui';
import { TextField } from '@/components/inputs/textField';

import styles from './page.module.scss';

const SignupInfoPage = () => {
  return (
    <>
      <h2 className={styles.title}>회원가입</h2>
      <StepIndicator currentStep={3} />
      <Form className={styles.form}>
        <FormItem>
          <FormLabel htmlFor="id">
            아이디 <FormAsterisk />
          </FormLabel>
          <FormField className={styles['button-field']}>
            <TextField
              id="id"
              placeholder="아이디를 입력해 주세요."
              block
              invalid={true}
              size="large"
            />
            <Button size="large" variant="outline">
              중복확인
            </Button>
          </FormField>
          <FormDescription>
            (영문, 숫자, 영문+숫자 조합으로 4~15자)
          </FormDescription>
          <FormMessage>아이디를 입력해 주세요.</FormMessage>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="password">
            비밀번호
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              block
              id="password"
              type="password"
              placeholder="비밀번호를 입력해 주세요."
              invalid={true}
              size="large"
            />
          </FormField>
          <FormDescription>
            (영문+숫자+특수문자 조합으로 8~16자)
          </FormDescription>
          <FormMessage>비밀번호를 입력해 주세요.</FormMessage>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="passwordConfirm">
            비밀번호 확인
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              block
              id="passwordConfirm"
              type="password"
              placeholder="비밀번호를 한 번 더 입력해 주세요."
              invalid={true}
              size="large"
            />
          </FormField>
          <FormMessage>비밀번호를 입력해 주세요.</FormMessage>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="name">
            이름
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              block
              id="name"
              placeholder="이름을 입력해 주세요."
              size="large"
              defaultValue="홍길동"
              readOnly
            />
          </FormField>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="phoneNumber">
            휴대폰 번호
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              block
              id="phoneNumber"
              placeholder="휴대폰 번호를 입력해 주세요."
              size="large"
              defaultValue="010-1234-5678"
              readOnly
            />
          </FormField>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="birthday">생년월일</FormLabel>
          <FormField>
            <Datepicker
              block
              defaultValue={new Date('2025-05-29T03:56:25.151Z')}
              readOnly
              size="large"
            />
          </FormField>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="gender">
            성별
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <RadioGroup
              name="gender"
              className={styles['gender-radio-group']}
              defaultValue="male"
              readOnly
            >
              <Radio value="male">남성</Radio>
              <Radio value="female">여성</Radio>
            </RadioGroup>
          </FormField>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="email">
            이메일 <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              id="email"
              type="email"
              placeholder="이메일을 입력해주세요. (abc@gmail.com)"
              block
              invalid={true}
              size="large"
            />
          </FormField>
          <FormMessage>이메일을 입력해 주세요.</FormMessage>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="postcode">주소</FormLabel>
          <div className={styles['address-fields']}>
            <FormField className={styles['button-field']}>
              <TextField
                id="postcode"
                type="number"
                placeholder="우편번호"
                block
                readOnly
                size="large"
              />
              <Button size="large" variant="outline">
                검색
              </Button>
            </FormField>
            <FormField>
              <TextField id="address" placeholder="주소" block readOnly />
            </FormField>
            <FormField>
              <TextField
                id="detailAddress"
                placeholder="상세주소를 입력해 주세요."
                block
                invalid={true}
                size="large"
              />
            </FormField>
          </div>
          <FormMessage>주소를 검색해 주세요.</FormMessage>
        </FormItem>
      </Form>
      <div className={styles['navigation-box']}>
        <Button block size="large" color="gray">
          이전
        </Button>
        <Button block size="large">
          가입하기
        </Button>
      </div>
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              아이디 중복확인 미진행
            </AlertDialogTitle>
            <AlertDialogDescription>
              아이디 중복확인을 진행해 주세요.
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

export default SignupInfoPage;
