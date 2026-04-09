import clsx from 'clsx';

import styles from './PointOrderList.module.scss';
import { PointOrderListItem } from './PointOrderListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { PointOrderItem } from './PointOrderListItem.ui';

interface PointOderListProps extends ComponentPropsWithRef<'div'> {
  data: PointOrderItem[];
}

export const PointOrderList = ({
  data,
  className,
  ...rest
}: PointOderListProps) => {
  const classNames = clsx(styles['point-order-list'], className);

  return (
    <div className={classNames} {...rest}>
      <ul className={styles['list-ul']}>
        {data.map(item => (
          <PointOrderListItem item={item} key={item.id} />
        ))}
      </ul>
    </div>
  );
};
