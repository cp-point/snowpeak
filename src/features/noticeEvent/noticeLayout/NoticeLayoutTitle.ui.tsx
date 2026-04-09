import clsx from 'clsx';

import styles from './NoticeLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const NoticeLayoutTitle = ({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<'h2'>) => {
  const classNames = clsx(styles.title, className);

  return (
    <h2 className={classNames} {...rest}>
      {children}
    </h2>
  );
};
