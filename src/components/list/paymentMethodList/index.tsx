import clsx from 'clsx';

import styles from './PaymentMethodList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type PaymentMethodListProps = ComponentPropsWithRef<'div'>;

export const PaymentMethodList = ({
  children,
  className,
  ...rest
}: PaymentMethodListProps) => {
  const classNames = clsx(styles['payment-method-list'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
