'use client';

import { Button } from '@/components/buttons/button';
import { Checkbox } from '@/components/inputs/checkbox';
import { CheckboxGroup } from '@/components/inputs/checkbox/CheckboxGroup.ui';
import { Form } from '@/components/inputs/form';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { Radio } from '@/components/inputs/radio';
import { RadioGroup } from '@/components/inputs/radio/RadioGroup.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';

import styles from './feedbackForm.module.scss';

export const FeedbackForm = ({
  ...rest
}: React.ComponentProps<typeof Form>) => {
  return (
    <>
      <Form className={styles.form} {...rest}>
        <FormItem>
          <FormLabel className={styles.label}>
            1. 서비스 종류를 말해주세요.
          </FormLabel>
          <FormField>
            <RadioGroup
              name="serviceType"
              direction="column"
              className={styles['radio-group']}
            >
              <Radio value="repair">수리</Radio>
              <Radio value="fix">수선</Radio>
              <Radio value="inspection">검품 (반품&교환)</Radio>
            </RadioGroup>
          </FormField>
        </FormItem>
        <FormItem>
          <FormLabel className={styles.label}>
            2. 서비스는 신속히 처리되었습니까?
          </FormLabel>
          <FormField>
            <CheckboxGroup
              name="serviceSpeed"
              className={styles['checkbox-group']}
            >
              <Checkbox value="fast">신속하게 처리되었습니다.</Checkbox>
              <Checkbox value="slow">속도 개선이 필요합니다.</Checkbox>
            </CheckboxGroup>
          </FormField>
        </FormItem>
        <FormItem>
          <FormLabel className={styles.label}>
            3. 서비스 품질에 만족하십니까?
          </FormLabel>
          <FormField>
            <RadioGroup name="satisfaction" className={styles['rating-group']}>
              <Radio value="5">매우 만족</Radio>
              <Radio value="4">만족</Radio>
              <Radio value="3">보통</Radio>
              <Radio value="2">불만족</Radio>
              <Radio value="1">매우 불만족</Radio>
            </RadioGroup>
          </FormField>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="improvement" className={styles.label}>
            4. 만족했던 담당자의 응대가 있다면 알려주세요.
          </FormLabel>
          <FormField>
            <TextField
              block
              id="serviceQuality"
              placeholder="내용을 작성해 주세요."
            />
          </FormField>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="damage" className={styles.label}>
            5. 기타 의견이 있을 경우 작성해 주세요.
          </FormLabel>
          <FormField>
            <Textarea
              block
              id="etc"
              placeholder="내용을 작성해 주세요."
              className={styles.textarea}
            />
          </FormField>
        </FormItem>
        <p className={styles['survey-message']}>
          설문에 참여해 주셔서 감사합니다.
        </p>
        <FormActions className={styles.actions}>
          <Button size="large" type="submit">
            제출하기
          </Button>
        </FormActions>
      </Form>
    </>
  );
};
