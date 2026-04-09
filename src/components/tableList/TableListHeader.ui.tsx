import clsx from 'clsx';

import styles from './TableList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TableListHeaderProps = ComponentPropsWithRef<'div'>;

export const TableListHeader = ({
  className,
  children,
  ...rest
}: TableListHeaderProps) => {
  const classNames = clsx(styles.header, className);

  return (
    <div role="rowgroup" className={classNames} {...rest}>
      {children}
    </div>
  );
};
