import clsx from 'clsx';

import styles from './TimerInput.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TimerInputProps = ComponentPropsWithRef<'div'>;

export const TimerInput = ({
  children,
  className,
  ...rest
}: TimerInputProps) => {
  return (
    <div className={clsx(styles.box, className)} {...rest}>
      {children}
    </div>
  );
};
