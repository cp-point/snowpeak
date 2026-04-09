import clsx from 'clsx';

import styles from './Table.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TableRootProps = ComponentPropsWithRef<'table'>;

export const TableRoot = ({ className, children, ...rest }: TableRootProps) => {
  const classNames = clsx(styles.root, className);

  return (
    <table className={classNames} {...rest}>
      {children}
    </table>
  );
};
