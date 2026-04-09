import clsx from 'clsx';

import styles from './ReservationList.module.scss';
import { ReservationListItem } from './ReservationList.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Reservation } from './ReservationList.ui';

interface PurchaseListProps extends ComponentPropsWithRef<'ul'> {
  data?: Reservation[];
}

export const ReservationList = ({
  data,
  className,
  ...rest
}: PurchaseListProps) => {
  const classNames = clsx(styles['purchase-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => <ReservationListItem item={item} key={item.id} />)}
    </ul>
  );
};
