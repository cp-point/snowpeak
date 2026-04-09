import clsx from 'clsx';

import styles from './ProductList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ProductListItemProps = ComponentPropsWithRef<'li'>;

export const ProductListItem = ({
  className,
  children,
  ...rest
}: ProductListItemProps) => {
  const classNames = clsx(styles.item, className);

  return (
    <li className={classNames} {...rest}>
      {children}
    </li>
  );
};
