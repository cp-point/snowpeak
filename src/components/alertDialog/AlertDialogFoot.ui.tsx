import clsx from 'clsx';

import styles from './AlertDialog.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AlertDialogFootProps = ComponentPropsWithRef<'div'>;

export const AlertDialogFoot = ({
  className,
  ...rest
}: AlertDialogFootProps) => (
  <div className={clsx(styles.foot, className)} {...rest} />
);
