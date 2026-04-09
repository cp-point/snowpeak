import { Close, Content, Overlay, Portal } from '@radix-ui/react-dialog';
import clsx from 'clsx';

import { CloseIcon } from '@/components/icons';

import styles from './Dialog.module.scss';

import type { DialogContentProps as RadixDialogContentProps } from '@radix-ui/react-dialog';

export type DialogContentProps = RadixDialogContentProps & {
  maxWidth?: string;
};

export const DialogContent = ({
  maxWidth = '50rem',
  className,
  children,
  ...rest
}: DialogContentProps) => (
  <Portal>
    <Overlay className={styles.overlay} />
    <Content
      className={clsx(styles.content, className)}
      style={{ '--dialog-content-max-width': maxWidth }}
      {...rest}
    >
      {children}
      <Close aria-label="닫기" className={styles['close-button']}>
        <CloseIcon className={styles['close-icon']} />
      </Close>
    </Content>
  </Portal>
);
