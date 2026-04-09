import clsx from 'clsx';

import styles from './ApplyRefundList.module.scss';
import { ApplyRefundListItem } from './ApplyRefundList.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Order } from './ApplyRefundList.ui';

interface PurchaseListProps extends ComponentPropsWithRef<'ul'> {
  data?: Order[] | undefined;
  download?: boolean;
  checkbox?: boolean;
}

export const ApplyRefundList = ({
  data,
  className,
  ...rest
}: PurchaseListProps) => {
  const classNames = clsx(styles['apply-refund-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => <ApplyRefundListItem item={item} key={item.id} />)}
    </ul>
  );
};
