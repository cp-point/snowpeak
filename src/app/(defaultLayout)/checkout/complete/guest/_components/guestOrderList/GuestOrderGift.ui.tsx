import clsx from 'clsx';

import styles from './GuestOrderList.module.scss';
import { GuestOrderGiftItem } from './GuestOrderGiftItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { GiftOrderItem } from './GuestOrderGiftItem.ui';

export interface GuestOrderGiftProps extends ComponentPropsWithRef<'div'> {
  data: GiftOrderItem[];
}

export const GuestOrderGift = ({
  data,
  className,
  ...rest
}: GuestOrderGiftProps) => {
  const classNames = clsx(styles['gift-wrap'], className);

  return (
    <div className={classNames} {...rest}>
      {data.length > 0 ? (
        <ul className={styles['list-ul']}>
          {data.map(item => (
            <GuestOrderGiftItem data={item} key={item.id} />
          ))}
        </ul>
      ) : null}
    </div>
  );
};
