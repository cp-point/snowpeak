import clsx from 'clsx';

import { AccountIcon } from '@/components/icons';

import styles from './PaymentMethodList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface PaymentMethodListAccountProps
  extends ComponentPropsWithRef<'input'> {
  labelProps?: ComponentPropsWithRef<'label'>;
}

export const PaymentMethodListAccount = ({
  className,
  labelProps,
  ...rest
}: PaymentMethodListAccountProps) => {
  const classNames = clsx(styles.item, styles.account, className);

  return (
    <label className={classNames} {...labelProps}>
      <input type="radio" id="point" className="hide" {...rest} />
      <AccountIcon className={styles.icon} />
      <span className={styles.text}>계좌이체</span>
    </label>
  );
};
