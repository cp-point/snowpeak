import clsx from 'clsx';

import styles from './PointOrderList.module.scss';
import { PointOrderGiftItem } from './PointOrderGiftItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { GiftOrderItem } from './PointOrderGiftItem.ui';

export interface PointOrderGiftProps extends ComponentPropsWithRef<'div'> {
  data: GiftOrderItem[];
}

export const PointOrderGift = ({
  data,
  className,
  ...rest
}: PointOrderGiftProps) => {
  const classNames = clsx(styles['gift-wrap'], className);

  return (
    <div className={classNames} {...rest}>
      {data.length > 0 ? (
        <ul className={styles['list-ul']}>
          {data.map(item => (
            <PointOrderGiftItem data={item} key={item.id} />
          ))}
        </ul>
      ) : null}
    </div>
  );
};
