import * as RadixAlertDialog from '@radix-ui/react-alert-dialog';
import clsx from 'clsx';

import styles from './AlertDialog.module.scss';

import type { AlertDialogCancelProps as RadixAlertDialogCancelProps } from '@radix-ui/react-alert-dialog';

export type AlertDialogCancelProps = RadixAlertDialogCancelProps;

export const AlertDialogCancel = ({
  className,
  ...rest
}: AlertDialogCancelProps) => (
  <RadixAlertDialog.Cancel
    className={clsx(styles.cancel, className)}
    {...rest}
  />
);
