import clsx from 'clsx';

import styles from './TimerInput.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TimerInputCountProps = ComponentPropsWithRef<'div'>;

export const TimerInputCount = ({
  children,
  className,
}: TimerInputCountProps) => {
  return <div className={clsx(styles.count, className)}>{children}</div>;
};
