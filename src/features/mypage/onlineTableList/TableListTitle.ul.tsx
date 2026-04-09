import clsx from 'clsx';

import styles from './OnlineTableList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TableListCellProps = ComponentPropsWithRef<'div'>;

export const OnlineTableListTitle = ({
  children,
  className,
  ...rest
}: TableListCellProps) => {
  return (
    <div
      role="columnheader"
      className={clsx(styles.title, className)}
      {...rest}
    >
      {children}
    </div>
  );
};
