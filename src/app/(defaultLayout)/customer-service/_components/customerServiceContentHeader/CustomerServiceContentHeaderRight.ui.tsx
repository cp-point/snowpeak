import clsx from 'clsx';

import styles from './MypageContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CustomerServiceContentHeaderRightProps =
  ComponentPropsWithRef<'div'>;

export const CustomerServiceContentHeaderRight = ({
  className,
  children,
  ...rest
}: CustomerServiceContentHeaderRightProps) => {
  const classNames = clsx(styles.right, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
