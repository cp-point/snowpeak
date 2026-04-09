import * as RadixAlertDialog from '@radix-ui/react-alert-dialog';
import clsx from 'clsx';

import styles from './AlertDialog.module.scss';

import type { AlertDialogActionProps as RadixAlertDialogActionProps } from '@radix-ui/react-alert-dialog';

export type AlertDialogActionProps = RadixAlertDialogActionProps;

export const AlertDialogAction = ({
  className,
  ...rest
}: AlertDialogActionProps) => (
  <RadixAlertDialog.Action
    className={clsx(styles.action, className)}
    {...rest}
  />
);
