import { Close } from '@radix-ui/react-dialog';
import clsx from 'clsx';

import styles from './Dialog.module.scss';

import type { DialogCloseProps as RadixDialogCloseProps } from '@radix-ui/react-dialog';

export type DialogCloseProps = RadixDialogCloseProps;

export const DialogClose = ({ className, ...rest }: DialogCloseProps) => (
  <Close className={clsx(styles.close, className)} {...rest} />
);
