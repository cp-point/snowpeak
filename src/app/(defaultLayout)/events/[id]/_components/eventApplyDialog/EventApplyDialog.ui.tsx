import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogClose } from '@/components/dialog/DialogClose.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogFoot } from '@/components/dialog/DialogFoot.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { Form } from '@/components/inputs/form';
import { FormAsterisk } from '@/components/inputs/form/FormAsterisk.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';

import styles from './EventApplyDialog.module.scss';

export const EventApplyDialog = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" className={styles['apply-btn']}>
          접수하기
        </Button>
      </DialogTrigger>
      <DialogContent maxWidth="50rem">
        <DialogTitle>접수하기</DialogTitle>
        <DialogBox>
          <div className={styles.header}>2024 Starter Camp 접수</div>
          <Form className={styles.form}>
            <FormItem>
              <FormLabel className={styles.label} htmlFor="date">
                신청일자
                <FormAsterisk />
              </FormLabel>
              <FormField>
                <Select
                  block
                  defaultValue="date1"
                  className={styles['date-select']}
                >
                  <SelectOption value="date1">
                    [2박 3일] 9월 23일 (금) ~ 9월 25일 (일)
                  </SelectOption>
                  <SelectOption value="date2">
                    [3박 4일] 9월 23일 (금) ~ 9월 26일 (일)
                  </SelectOption>
                  <SelectOption value="date3">
                    [4박 5일] 9월 23일 (금) ~ 9월 27일 (일)
                  </SelectOption>
                </Select>
              </FormField>
            </FormItem>
            <FormItem className={styles.participants}>
              <FormLabel className={styles.label} htmlFor="participants">
                참여인원
                <FormAsterisk />
              </FormLabel>
              <FormField className={styles['participants-field']}>
                <div className={styles['input-group']}>
                  <TextField
                    id="participants"
                    type="text"
                    placeholder="이름을 입력해 주세요."
                    className={styles.input}
                  />
                  <Select placeholder="선택" className={styles.select}>
                    <SelectOption value="adult">어른</SelectOption>
                    <SelectOption value="teenager">청소년</SelectOption>
                    <SelectOption value="child">어린이</SelectOption>
                    <SelectOption value="baby">유아</SelectOption>
                  </Select>
                  <Button variant="outline" className={styles['delete-btn']}>
                    삭제
                  </Button>
                </div>
                <Button size="xsmall" className={styles['add-btn']}>
                  인원 추가
                </Button>
              </FormField>
            </FormItem>
            <FormItem>
              <FormLabel className={styles.label} htmlFor="inquiry">
                문의 및 요청 사항
              </FormLabel>
              <FormField>
                <TextField
                  block
                  id="inquiry"
                  type="text"
                  placeholder="내용을 입력해 주세요."
                />
              </FormField>
            </FormItem>
            <FormItem className={styles.etc}>
              <FormLabel htmlFor="etc" className={styles.label}>
                추가 항목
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
          </Form>
        </DialogBox>
        <DialogFoot className={styles['dialog-foot']}>
          <DialogClose asChild className={styles['dialog-close']}>
            <Button color="gray">취소</Button>
          </DialogClose>
          <DialogClose asChild className={styles['dialog-close']}>
            <Button>접수하기</Button>
          </DialogClose>
        </DialogFoot>
      </DialogContent>
    </Dialog>
  );
};
