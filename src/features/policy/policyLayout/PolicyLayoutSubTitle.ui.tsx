import clsx from 'clsx';

import styles from './PolicyLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const PolicyLayoutSubTitle = ({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<'p'>) => {
  const classNames = clsx(styles['sub-title'], className);

  return (
    <p className={classNames} {...rest}>
      {children}
    </p>
  );
};
