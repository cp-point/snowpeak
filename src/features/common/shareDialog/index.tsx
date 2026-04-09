import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import {
  FacebookBgCircleIcon,
  KakaoBgCircleIcon,
  UrlBgCircleIcon,
} from '@/components/icons';

import styles from './ShareDialog.module.scss';

import type { DialogProps } from '@/components/dialog';

export const ShareDialog = ({ children, ...props }: DialogProps) => {
  return (
    <Dialog {...props}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent maxWidth="40rem">
        <DialogTitle>공유하기</DialogTitle>
        <DialogBox>
          <ul className={styles.list}>
            <li>
              <button type="button">
                <UrlBgCircleIcon />
                URL
              </button>
            </li>
            <li>
              <button type="button">
                <KakaoBgCircleIcon />
                카카오톡
              </button>
            </li>
            <li>
              <button type="button">
                <FacebookBgCircleIcon />
                페이스북
              </button>
            </li>
          </ul>
        </DialogBox>
      </DialogContent>
    </Dialog>
  );
};
