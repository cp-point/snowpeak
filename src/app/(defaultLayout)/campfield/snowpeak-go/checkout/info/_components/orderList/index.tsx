import clsx from 'clsx';

import styles from './OrderList.module.scss';
import { OrderListItem } from './OrderListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { OrderListItemItem } from './OrderListItem.ui';

interface OderListProps extends ComponentPropsWithRef<'div'> {
  data: OrderListItemItem[];
}

export const OrderList = ({ data, className, ...rest }: OderListProps) => {
  const classNames = clsx(styles['member-order-list'], className);

  return (
    <div className={classNames} {...rest}>
      <ul className={styles['list-ul']}>
        {data.map(item => (
          <OrderListItem item={item} key={item.id} />
        ))}
      </ul>
    </div>
  );
};
