import * as RadixAlertDialog from '@radix-ui/react-alert-dialog';
import clsx from 'clsx';

import styles from './AlertDialog.module.scss';

import type { AlertDialogContentProps as RadixAlertDialogContentProps } from '@radix-ui/react-alert-dialog';

export type AlertDialogContentProps = RadixAlertDialogContentProps & {
  maxWidth?: string;
};

export const AlertDialogContent = ({
  maxWidth = '43rem',
  className,
  children,
  ...rest
}: AlertDialogContentProps) => (
  <RadixAlertDialog.Portal>
    <RadixAlertDialog.Overlay className={styles.overlay} />
    <RadixAlertDialog.Content
      className={clsx(styles.content, className)}
      style={{ '--alert-dialog-max-width': maxWidth }}
      {...rest}
    >
      {children}
    </RadixAlertDialog.Content>
  </RadixAlertDialog.Portal>
);
