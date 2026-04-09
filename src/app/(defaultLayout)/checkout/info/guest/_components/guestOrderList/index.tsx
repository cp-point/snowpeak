import clsx from 'clsx';

import styles from './GuestOrderList.module.scss';
import { GuestOrderListItem } from './GuestOrderListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { GuestOrderItem } from './GuestOrderListItem.ui';

interface GuestOderListProps extends ComponentPropsWithRef<'div'> {
  data: GuestOrderItem[];
}

export const GuestOrderList = ({
  data,
  className,
  ...rest
}: GuestOderListProps) => {
  const classNames = clsx(styles['guest-order-list'], className);

  return (
    <div className={classNames} {...rest}>
      <ul className={styles['list-ul']}>
        {data.map(item => (
          <GuestOrderListItem item={item} key={item.id} />
        ))}
      </ul>
    </div>
  );
};
