import clsx from 'clsx';

import styles from './OfflinePurchaseList.module.scss';
import { OfflinePurchaseListItem } from './OfflinePurchaseList.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Order } from './OfflinePurchaseList.ui';

interface PurchaseListProps extends ComponentPropsWithRef<'ul'> {
  data?: Order[];
  download?: boolean;
}

export const OfflinePurchaseList = ({
  data,
  className,
  download = false,
  ...rest
}: PurchaseListProps) => {
  const classNames = clsx(styles['purchase-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => (
        <OfflinePurchaseListItem
          item={item}
          key={item.id}
          download={download}
        />
      ))}
    </ul>
  );
};
