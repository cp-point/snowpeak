import clsx from 'clsx';

import styles from './CustomerLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const CustomerLayoutSubTitle = ({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<'p'>) => {
  const classNames = clsx(styles['sub-title'], className);

  return (
    <p className={classNames} {...rest}>
      {children}
    </p>
  );
};
