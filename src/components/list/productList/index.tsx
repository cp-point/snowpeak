import clsx from 'clsx';

import styles from './ProductList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ProductListProps = ComponentPropsWithRef<'div'>;

export const ProductList = ({
  className,
  children,
  ...rest
}: ProductListProps) => {
  const classNames = clsx(styles['product-list'], className);

  return (
    <div className={classNames} {...rest}>
      <ul className={styles.list}>{children}</ul>
    </div>
  );
};
