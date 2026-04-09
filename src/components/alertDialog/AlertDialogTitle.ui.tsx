import * as RadixAlertDialog from '@radix-ui/react-alert-dialog';
import clsx from 'clsx';

import styles from './AlertDialog.module.scss';

import type { AlertDialogTitleProps as RadixAlertDialogTitleProps } from '@radix-ui/react-alert-dialog';

export type AlertDialogTitleProps = RadixAlertDialogTitleProps;

export const AlertDialogTitle = ({
  className,
  ...rest
}: AlertDialogTitleProps) => (
  <RadixAlertDialog.Title className={clsx(styles.title, className)} {...rest} />
);
