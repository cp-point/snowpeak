import clsx from 'clsx';

import styles from './TableList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TableListProps = ComponentPropsWithRef<'div'> & {
  columns: string;
};

export const TableList = ({
  columns,
  style,
  className,
  children,
  ...rest
}: TableListProps) => {
  const classNames = clsx(styles['table-list'], className);

  return (
    <div
      className={classNames}
      role="table"
      style={{
        '--table-list-grid-template-columns': columns,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
};
