import clsx from 'clsx';

import styles from './Calendar.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const CalendarContainer = ({
  ref,
  className,
  ...restProps
}: ComponentPropsWithRef<'div'>) => {
  const classNames = clsx(styles.container, className);

  return <div ref={ref} className={classNames} {...restProps} />;
};
