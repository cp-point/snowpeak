import clsx from 'clsx';

import { PointIcon } from '@/components/icons';

import styles from './PaymentMethodList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface PaymentMethodListPointProps
  extends ComponentPropsWithRef<'input'> {
  labelProps?: ComponentPropsWithRef<'label'>;
}

export const PaymentMethodListPoint = ({
  className,
  labelProps,
  ...rest
}: PaymentMethodListPointProps) => {
  const classNames = clsx(styles.item, styles.point, className);

  return (
    <label className={classNames} {...labelProps}>
      <input type="radio" id="point" className="hide" {...rest} />
      <PointIcon className={styles.icon} />
      <span className={styles.text}>포인트</span>
    </label>
  );
};
