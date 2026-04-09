import clsx from 'clsx';

import styles from './CheckoutContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CheckoutContentHeaderLeftProps = ComponentPropsWithRef<'div'>;

export const CheckoutContentHeaderLeft = ({
  className,
  children,
  ...rest
}: CheckoutContentHeaderLeftProps) => {
  const classNames = clsx(styles.left, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
