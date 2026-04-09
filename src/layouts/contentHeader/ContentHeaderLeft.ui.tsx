import clsx from 'clsx';

import styles from './ContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ContentHeaderLeftProps = ComponentPropsWithRef<'div'>;

export const ContentHeaderLeft = ({
  className,
  children,
  ...rest
}: ContentHeaderLeftProps) => {
  const classNames = clsx(styles.left, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
