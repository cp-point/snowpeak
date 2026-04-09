import clsx from 'clsx';

import { EqualsIcon, MinusIcon, PlusIcon } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './PaymentList.module.scss';

import type { ComponentPropsWithoutRef } from 'react';

export interface PaymentListProps extends ComponentPropsWithoutRef<'div'> {
  className?: string;
  items: {
    summary: {
      label: string;
      value: string;
    };
    details?: {
      label: string;
      value: string;
    }[];
  }[];
}

export const PaymentList = ({
  className,
  items,
  ...rest
}: PaymentListProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={clsx(styles.container, className)} {...rest}>
      {items.map((item, index) => {
        return (
          <div className={styles.item} key={`list-item-${String(index)}`}>
            {isPc && (index === 1 || index === 2 || index === 3) && (
              <div className={styles.operator}>
                <span className={styles['operator-icon']}>
                  {index === 1 && <MinusIcon size="1.6rem" />}
                  {index === 2 && <PlusIcon size="1.6rem" />}
                  {index === 3 && <EqualsIcon size="1.6rem" />}
                </span>
              </div>
            )}

            <div className={styles.summary}>
              <div
                className={clsx(styles['summary-label'], {
                  [styles.highlight]: index === 3,
                })}
              >
                {item.summary.label}
              </div>
              <div
                className={clsx(styles['summary-value'], {
                  [styles.highlight]: index === 3,
                })}
              >
                {!isPc && index === 1 && (
                  <span className={styles['summary-operator']}>-</span>
                )}
                {item.summary.value}
              </div>
            </div>

            {item.details && item.details.length > 0 && (
              <div className={styles.detail}>
                {item.details.map((detail, index) => (
                  <div
                    key={`detail-${String(index)}`}
                    className={styles['detail-item']}
                  >
                    <div className={styles['detail-label']}>{detail.label}</div>
                    <div className={styles['detail-value']}>{detail.value}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
