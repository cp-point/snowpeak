import clsx from 'clsx';

import styles from './TableList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TableListCellProps = ComponentPropsWithRef<'div'>;

export const TableListCell = ({
  className,
  children,
  ...rest
}: TableListCellProps) => {
  const classNames = clsx(styles.cell, className);

  return (
    <div role="columnheader" className={classNames} {...rest}>
      {children}
    </div>
  );
};
