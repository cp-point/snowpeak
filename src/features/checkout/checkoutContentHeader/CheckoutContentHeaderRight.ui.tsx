import clsx from 'clsx';

import styles from './CheckoutContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CheckoutContentHeaderRightProps = ComponentPropsWithRef<'div'>;

export const CheckoutContentHeaderRight = ({
  className,
  children,
  ...rest
}: CheckoutContentHeaderRightProps) => {
  const classNames = clsx(styles.right, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
