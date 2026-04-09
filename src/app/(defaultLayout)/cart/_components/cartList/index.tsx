import clsx from 'clsx';

import styles from './CartList.module.scss';
import { CartListItem } from './CartListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Order } from './CartListItem.ui';

interface CartListProps extends ComponentPropsWithRef<'ul'> {
  data?: Order[];
}

export const CartList = ({ data, className, ...rest }: CartListProps) => {
  const classNames = clsx(styles['cart-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => <CartListItem item={item} key={item.id} />)}
    </ul>
  );
};
