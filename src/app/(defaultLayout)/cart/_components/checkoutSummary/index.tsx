'use client';

import clsx from 'clsx';

import { Button } from '@/components/buttons/button';
import { EqualsIcon, MinusIcon, PlusIcon } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CheckoutSummary.module.scss';

import type { ComponentPropsWithoutRef } from 'react';

export interface CheckoutSummaryProps extends ComponentPropsWithoutRef<'div'> {
  className?: string;
  items: {
    label: string;
    value: string;
  }[];
}

export const CheckoutSummary = ({
  className,
  items,
  ...rest
}: CheckoutSummaryProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={clsx(styles.container, className)} {...rest}>
      {items.map((item, index) => {
        return (
          <div className={styles.summary} key={`summary-item-${String(index)}`}>
            {isPc && (index === 1 || index === 2 || index === 3) && (
              <div className={styles.operator}>
                <span className={styles['operator-icon']}>
                  {index === 1 && <MinusIcon size="1.6rem" />}
                  {index === 2 && <PlusIcon size="1.6rem" />}
                  {index === 3 && <EqualsIcon size="1.6rem" />}
                </span>
              </div>
            )}

            <div
              className={clsx(styles['summary-label'], {
                [styles.highlight]: index === 3,
              })}
            >
              {item.label}
            </div>
            <div
              className={clsx(styles['summary-value'], {
                [styles.highlight]: index === 3,
              })}
            >
              {item.value}
            </div>
          </div>
        );
      })}

      <div className={styles['button-container']}>
        <Button
          size="large"
          color="default"
          variant="default"
          className={styles.button}
        >
          주문하기
        </Button>
      </div>
    </div>
  );
};
