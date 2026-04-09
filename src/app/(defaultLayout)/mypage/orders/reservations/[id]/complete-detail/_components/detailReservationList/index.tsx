import clsx from 'clsx';

import styles from './DetailReservationList.module.scss';
import { DetailReservationListItem } from './DetailReservationList.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Reservation } from './DetailReservationList.ui';

interface PurchaseListProps extends ComponentPropsWithRef<'ul'> {
  data?: Reservation[] | undefined;
}

export const DetailReservationList = ({
  data,
  className,
  ...rest
}: PurchaseListProps) => {
  const classNames = clsx(styles['purchase-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => (
        <DetailReservationListItem item={item} key={item.id} />
      ))}
    </ul>
  );
};
