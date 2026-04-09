import clsx from 'clsx';

import styles from './OnlinePurchaseList.module.scss';
import { OnlinePurchaseListItem } from './OnlinePurchaseList.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Order } from './OnlinePurchaseList.ui';

interface PurchaseListProps extends ComponentPropsWithRef<'ul'> {
  data?: Order[];
  download?: boolean;
}

export const OnlinePurchaseList = ({
  data,
  className,
  download = false,
  ...rest
}: PurchaseListProps) => {
  const classNames = clsx(styles['purchase-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => (
        <OnlinePurchaseListItem item={item} key={item.id} download={download} />
      ))}
    </ul>
  );
};
