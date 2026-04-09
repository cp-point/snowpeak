import clsx from 'clsx';

import styles from './MypageContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MypageContentHeaderRightProps = ComponentPropsWithRef<'div'>;

export const MypageContentHeaderRight = ({
  className,
  children,
  ...rest
}: MypageContentHeaderRightProps) => {
  const classNames = clsx(styles.right, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
