import * as RadixAlertDialog from '@radix-ui/react-alert-dialog';
import clsx from 'clsx';

import styles from './AlertDialog.module.scss';

import type { AlertDialogDescriptionProps as RadixAlertDialogDescriptionProps } from '@radix-ui/react-alert-dialog';

export type AlertDialogDescriptionProps = RadixAlertDialogDescriptionProps;

export const AlertDialogDescription = ({
  className,
  ...rest
}: AlertDialogDescriptionProps) => (
  <RadixAlertDialog.Description
    className={clsx(styles.description, className)}
    {...rest}
  />
);
