import clsx from 'clsx';

import styles from './MypageContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MypageContentHeaderProps = ComponentPropsWithRef<'div'>;

export const MypageContentHeader = ({
  className,
  children,
  ...rest
}: MypageContentHeaderProps) => {
  const classNames = clsx(styles['checkout-content-header'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
