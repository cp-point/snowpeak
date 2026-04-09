import clsx from 'clsx';

import styles from './Table.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TableProps = ComponentPropsWithRef<'div'>;

export const Table = ({ className, children, ...rest }: TableProps) => {
  const classNames = clsx(styles.table, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
