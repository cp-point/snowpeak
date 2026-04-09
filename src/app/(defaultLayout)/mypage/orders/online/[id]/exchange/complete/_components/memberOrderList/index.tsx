import clsx from 'clsx';

import styles from './MemberOrderList.module.scss';
import { MemberOrderListItem } from './MemberOrderListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { MemberOrderItem } from './MemberOrderListItem.ui';

interface OderListProps extends ComponentPropsWithRef<'div'> {
  data: MemberOrderItem[];
}

export const MemberOrderList = ({
  data,
  className,
  ...rest
}: OderListProps) => {
  const classNames = clsx(styles['member-order-list'], className);

  return (
    <div className={classNames} {...rest}>
      <ul className={styles['list-ul']}>
        {data.map(item => (
          <MemberOrderListItem item={item} key={item.id} />
        ))}
      </ul>
    </div>
  );
};
