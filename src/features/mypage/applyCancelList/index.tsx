import clsx from 'clsx';

import styles from './ApplyCancelList.module.scss';
import { ApplyCancelListItem } from './ApplyCancelList.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Order } from './ApplyCancelList.ui';

interface PurchaseListProps extends ComponentPropsWithRef<'ul'> {
  data?: Order[] | undefined;
  download?: boolean;
  checkbox?: boolean;
}

export const ApplyCancelList = ({
  data,
  className,
  download = false,
  checkbox = true,
  ...rest
}: PurchaseListProps) => {
  const classNames = clsx(styles['purchase-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => (
        <ApplyCancelListItem
          item={item}
          key={item.id}
          download={download}
          checkbox={checkbox}
        />
      ))}
    </ul>
  );
};
