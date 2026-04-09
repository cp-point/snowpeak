import clsx from 'clsx';

import styles from './CustomerServiceContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CustomerServiceContentHeaderLeftProps =
  ComponentPropsWithRef<'div'>;

export const CustomerServiceContentHeaderLeft = ({
  className,
  children,
  ...rest
}: CustomerServiceContentHeaderLeftProps) => {
  const classNames = clsx(styles.left, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
