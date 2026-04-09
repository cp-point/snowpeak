import clsx from 'clsx';

import styles from './CheckoutContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CheckoutContentHeaderProps = ComponentPropsWithRef<'div'>;

export const CheckoutContentHeader = ({
  className,
  children,
  ...rest
}: CheckoutContentHeaderProps) => {
  const classNames = clsx(styles['checkout-content-header'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
