import clsx from 'clsx';

import styles from './CustomerServiceContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CustomerServiceContentHeaderProps = ComponentPropsWithRef<'div'>;

export const CustomerServiceContentHeader = ({
  className,
  children,
  ...rest
}: CustomerServiceContentHeaderProps) => {
  const classNames = clsx(styles['checkout-content-header'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
