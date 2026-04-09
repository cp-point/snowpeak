import clsx from 'clsx';

import styles from './CouponList.module.scss';
import { CouponListItem } from './CouponListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Coupon } from './CouponListItem.ui';

interface CouponListProps extends ComponentPropsWithRef<'ul'> {
  data?: Coupon[] | undefined;
}

export const CouponList = ({ data, className, ...rest }: CouponListProps) => {
  const classNames = clsx(styles['coupon-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map(item => <CouponListItem item={item} key={item.id} />)}
    </ul>
  );
};
