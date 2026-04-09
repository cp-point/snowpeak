import clsx from 'clsx';

import styles from './Dialog.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type DialogBoxProps = ComponentPropsWithRef<'div'>;

export const DialogBox = ({ className, ...rest }: DialogBoxProps) => (
  <div className={clsx(styles.box, className)} {...rest} />
);
