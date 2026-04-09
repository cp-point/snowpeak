import clsx from 'clsx';

import styles from './CustomerLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const CustomerLayoutContentArea = ({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<'div'>) => {
  const classNames = clsx(styles['content-area'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
