import clsx from 'clsx';

import styles from './TimerInput.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TimerInputInputProps = ComponentPropsWithRef<'div'>;

export const TimerInputInput = ({
  children,
  className,
}: TimerInputInputProps) => {
  return <div className={clsx(styles.input, className)}>{children}</div>;
};
