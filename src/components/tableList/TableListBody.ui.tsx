import clsx from 'clsx';

import styles from './TableList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TableListBodyProps = ComponentPropsWithRef<'div'>;

export const TableListBody = ({
  className,
  children,
  ...rest
}: TableListBodyProps) => {
  const classNames = clsx(styles.body, className);

  return (
    <div role="rowgroup" className={classNames} {...rest}>
      {children}
    </div>
  );
};
