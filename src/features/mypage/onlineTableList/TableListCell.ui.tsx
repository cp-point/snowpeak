import styles from './OnlineTableList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TableListCellProps = ComponentPropsWithRef<'div'>;

export const OnlineTableListCell = ({
  children,
  ...rest
}: TableListCellProps) => {
  return (
    <div role="columnheader" className={styles.cell} {...rest}>
      {children}
    </div>
  );
};
