import clsx from 'clsx';

import styles from './NoticeLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const NoticeLayout = ({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<'div'>) => {
  const classNames = clsx(styles.container, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
