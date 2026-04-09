import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';

import styles from './CafeDiningMenuDetailDialog.module.scss';

import type { DialogProps } from '@/components/dialog';

export interface CafeDiningMenuDetailDialogData {
  title: string;
  content: string;
}

export interface CafeDiningMenuDetailDialogProps extends DialogProps {
  data: CafeDiningMenuDetailDialogData;
}

export const CafeDiningMenuDetailDialog = ({
  data,
  ...rest
}: CafeDiningMenuDetailDialogProps) => {
  return (
    <Dialog {...rest}>
      <DialogContent maxWidth="50rem" className={styles['dialog-content']}>
        <DialogTitle>메뉴 상세</DialogTitle>
        <DialogBox>
          <h2 className={styles.title}>{data.title}</h2>
          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: data.content }}
          />
        </DialogBox>
      </DialogContent>
    </Dialog>
  );
};
