import clsx from 'clsx';

import { CreditCardIcon } from '@/components/icons';

import styles from './PaymentMethodList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface PaymentMethodListCreditProps
  extends ComponentPropsWithRef<'input'> {
  labelProps?: ComponentPropsWithRef<'label'>;
}

export const PaymentMethodListCredit = ({
  className,
  labelProps,
  ...rest
}: PaymentMethodListCreditProps) => {
  const classNames = clsx(styles.item, styles.point, className);

  return (
    <label className={classNames} {...labelProps}>
      <input type="radio" id="point" className="hide" {...rest} />
      <CreditCardIcon className={styles.icon} />
      <span className={styles.text}>신용카드</span>
    </label>
  );
};
