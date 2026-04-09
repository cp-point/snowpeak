// import Image from 'next/image';

import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogClose } from '@/components/dialog/DialogClose.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogFoot } from '@/components/dialog/DialogFoot.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { XIcon } from '@/components/icons';
// import { SearchCancelIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { CheckboxGroup } from '@/components/inputs/checkbox/CheckboxGroup.ui';
import { Form } from '@/components/inputs/form';
import { FormAsterisk } from '@/components/inputs/form/FormAsterisk.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { Textarea } from '@/components/inputs/textarea';

import styles from './EventApplyDialog.module.scss';

interface EventApplyDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export const EventApplyDialog = ({
  isOpen,
  onOpenChange,
}: EventApplyDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent maxWidth="50rem">
        <DialogTitle>참여하기</DialogTitle>
        <DialogBox>
          <Form className={styles.form}>
            <FormItem>
              <FormLabel className={styles.label} htmlFor="story">
                사연 내용
                <FormAsterisk />
              </FormLabel>
              <FormField>
                <Textarea
                  block
                  id="story"
                  name="story"
                  placeholder="사연 내용을 입력해 주세요."
                  className={styles.textarea}
                />
              </FormField>
            </FormItem>
            <FormItem className={styles.participants}>
              <FormLabel className={styles.label} htmlFor="photo">
                사진 첨부
                <FormAsterisk />
              </FormLabel>
              <FormField className={styles['upload-file-field']}>
                <div className={styles['upload-area']}>
                  <label htmlFor="photo" className={styles['upload-btn']}>
                    <span className="hide">사진 첨부 버튼</span>
                    <XIcon size="2.4rem" className={styles['x-icon']} />
                  </label>
                  <input
                    type="file"
                    id="photo"
                    name="photo"
                    accept="image/*"
                    className="hide"
                  />
                  {/* 첨부된 이미지 썸네일 UI */}
                  {/* <div className={styles['upload-img']}>
                    <Image
                      src="/@dummy/img/cafe-dining-menu-1.jpg"
                      alt="첨부된 이미지"
                      width={100}
                      height={100}
                    />
                    <SearchCancelIcon
                      size="1.8rem"
                      className={styles['cancel-icon']}
                    />
                  </div> */}
                </div>
                <span className={styles['upload-notice']}>
                  ※ 10MB 이하의 이미지 파일만 업로드 가능합니다.
                </span>
              </FormField>
            </FormItem>
            <CheckboxGroup
              name="agreement"
              id="agreement"
              onValueChange={value => {
                console.log('onValueChange value: ', value);
              }}
              className={styles['checkbox-group']}
            >
              <Checkbox value="agreement1">
                당첨 확인을 위해 첨부 사진 및 사연을
                <br />
                스노우피크코리아에서 열람하는 데 동의합니다.
              </Checkbox>
              <Checkbox value="agreement2">
                첨부 사진 및 사연은 사전 동의 후<br />
                스노우피크코리아의 컨텐츠로 활용될 수 있습니다.
              </Checkbox>
            </CheckboxGroup>
          </Form>
        </DialogBox>
        <DialogFoot className={styles['dialog-foot']}>
          <DialogClose asChild className={styles['dialog-close']}>
            <Button color="gray">취소</Button>
          </DialogClose>
          <DialogClose asChild className={styles['dialog-close']}>
            <Button>참여하기</Button>
          </DialogClose>
        </DialogFoot>
      </DialogContent>
    </Dialog>
  );
};
