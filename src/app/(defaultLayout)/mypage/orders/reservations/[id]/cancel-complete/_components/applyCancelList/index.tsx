import clsx from 'clsx';

import styles from './ApplyCancelList.module.scss';
import { ApplyCancelListItem } from './ApplyCancelList.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Order } from './ApplyCancelList.ui';

interface PurchaseListProps extends ComponentPropsWithRef<'ul'> {
  data?: Order[] | undefined;
}

export const ApplyCancelList = ({
  data,
  className,
  ...rest
}: PurchaseListProps) => {
  const classNames = clsx(styles['purchase-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => <ApplyCancelListItem item={item} key={item.id} />)}
    </ul>
  );
};
