import clsx from 'clsx';

import styles from './MypageContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MypageContentHeaderLeftProps = ComponentPropsWithRef<'div'>;

export const MypageContentHeaderLeft = ({
  className,
  children,
  ...rest
}: MypageContentHeaderLeftProps) => {
  const classNames = clsx(styles.left, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
