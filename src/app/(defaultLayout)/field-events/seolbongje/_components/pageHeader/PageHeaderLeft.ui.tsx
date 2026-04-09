import styles from './PageHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type PageHeaderLeftProps = ComponentPropsWithRef<'div'>;

export const PageHeaderLeft = ({ children, ...rest }: PageHeaderLeftProps) => {
  return (
    <div className={styles.left} {...rest}>
      {children}
    </div>
  );
};
