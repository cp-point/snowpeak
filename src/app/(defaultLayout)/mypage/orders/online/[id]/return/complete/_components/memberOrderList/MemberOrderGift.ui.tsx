import clsx from 'clsx';

import styles from './MemberOrderList.module.scss';
import { MemberOrderGiftItem } from './MemberOrderGiftItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { GiftOrderItem } from './MemberOrderGiftItem.ui';

export interface MemberOrderGiftProps extends ComponentPropsWithRef<'div'> {
  data: GiftOrderItem[];
}

export const MemberOrderGift = ({
  data,
  className,
  ...rest
}: MemberOrderGiftProps) => {
  const classNames = clsx(styles['gift-wrap'], className);

  return (
    <div className={classNames} {...rest}>
      {data.length > 0 ? (
        <ul className={styles['list-ul']}>
          {data.map(item => (
            <MemberOrderGiftItem data={item} key={item.id} />
          ))}
        </ul>
      ) : null}
    </div>
  );
};
