import clsx from 'clsx';

import styles from './PolicyArea.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const PolicyArea = ({
  className,
  children,
  ...rest
}: ComponentPropsWithRef<'div'>) => {
  const classNames = clsx(styles['policy-area'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
