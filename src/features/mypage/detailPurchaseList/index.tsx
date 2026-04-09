import clsx from 'clsx';

import styles from './DetailPurchaseList.module.scss';
import { DetailPurchaseListItem } from './DetailPurchaseList.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Order } from './DetailPurchaseList.ui';

interface PurchaseListProps extends ComponentPropsWithRef<'ul'> {
  data?: Order[] | undefined;
  download?: boolean;
}

export const DetailPurchaseList = ({
  data,
  className,
  download = false,
  ...rest
}: PurchaseListProps) => {
  const classNames = clsx(styles['purchase-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => (
        <DetailPurchaseListItem item={item} key={item.id} download={download} />
      ))}
    </ul>
  );
};
