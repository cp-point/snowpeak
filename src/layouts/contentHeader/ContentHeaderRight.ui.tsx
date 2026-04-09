import clsx from 'clsx';

import styles from './ContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ContentHeaderRightProps = ComponentPropsWithRef<'div'>;

export const ContentHeaderRight = ({
  className,
  children,
  ...rest
}: ContentHeaderRightProps) => {
  const classNames = clsx(styles.right, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
