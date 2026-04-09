import * as RadixAlertDialog from '@radix-ui/react-alert-dialog';
import clsx from 'clsx';

import styles from './AlertDialog.module.scss';

import type { AlertDialogTriggerProps as RadixAlertDialogTriggerProps } from '@radix-ui/react-alert-dialog';

export type AlertDialogTriggerProps = RadixAlertDialogTriggerProps;

export const AlertDialogTrigger = ({
  className,
  ...rest
}: AlertDialogTriggerProps) => (
  <RadixAlertDialog.Trigger
    className={clsx(styles.trigger, className)}
    {...rest}
  />
);
