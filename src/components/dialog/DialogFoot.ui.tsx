import clsx from 'clsx';

import styles from './Dialog.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type DialogFootProps = ComponentPropsWithRef<'div'>;

export const DialogFoot = ({ className, ...rest }: DialogFootProps) => (
  <div className={clsx(styles.foot, className)} {...rest} />
);
