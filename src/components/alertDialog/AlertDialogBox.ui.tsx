import clsx from 'clsx';

import styles from './AlertDialog.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AlertDialogBoxProps = ComponentPropsWithRef<'div'>;

export const AlertDialogBox = ({ className, ...rest }: AlertDialogBoxProps) => (
  <div className={clsx(styles.box, className)} {...rest} />
);
