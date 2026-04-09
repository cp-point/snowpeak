import styles from './PageHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type PageHeaderRightProps = ComponentPropsWithRef<'div'>;

export const PageHeaderRight = ({
  children,
  ...rest
}: PageHeaderRightProps) => {
  return (
    <div className={styles.right} {...rest}>
      {children}
    </div>
  );
};
