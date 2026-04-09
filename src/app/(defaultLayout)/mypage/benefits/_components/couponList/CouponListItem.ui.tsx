'use client';

import Link from 'next/link';

import { WarningCircleIcon } from '@/components/icons';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { TooltipTitle } from '@/components/tooltip/TooltipTitle.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CouponList.module.scss';

import type { ReactNode } from 'react';

export interface Coupon {
  id?: number;
  col1?: ReactNode;
  col2?: ReactNode;
  col3?: ReactNode;
  col4?: ReactNode;
  col5?: ReactNode;
}
interface CouponItemProps {
  item: Coupon;
}
export const CouponListItem = ({ item }: CouponItemProps) => {
  const isPc = useBreakpoint('pc');

  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        {isPc ? (
          <>
            <div className={styles.col1}>{item.col1}</div>
            <div className={styles.col2}>{item.col2}</div>
            <div className={styles.col3}>{item.col3}</div>
            <div className={styles.col4}>{item.col4}</div>
            <div className={styles.col5}>
              {item.col5 === 'tooltip' ? (
                <>
                  <span className={styles['btn-col5']}>적용상품</span>
                  <button type="button" {...triggerProps}>
                    <WarningCircleIcon />
                  </button>
                  {isOpen && (
                    <Tooltip
                      {...tooltipProps}
                      style={{
                        maxWidth: '30rem',
                        ...tooltipProps.style,
                      }}
                    >
                      <TooltipTitle>적용상품</TooltipTitle>
                      <TooltipDescription>
                        소프트쿨러18, 호즈키 츠치, 로우체어30 브라운, 헥사타프L,
                        기가파워랜턴씨, 플랫버너, 칼도마세트L, 적용상품명,
                        적용상품명, 적용상품명, 적용상품명, 적용상품명,
                        적용상품명, 적용상품명, 적용상품명, 적용상품명,
                        적용상품명, 적용상품명, 적용상품명, 적용상품명…
                      </TooltipDescription>
                    </Tooltip>
                  )}
                </>
              ) : (
                item.col5
              )}
            </div>
          </>
        ) : (
          <div className={styles['mob-wrap']}>
            <div className={styles.row1}>
              <div className={styles.col1}>{item.col1}</div>
              <span className={styles.line}></span>
              <div className={styles.col2}>{item.col2}</div>
            </div>
            <div className={styles.col3}>{item.col3}</div>
            <div className={styles.row2}>
              <div className={styles.col4}>{item.col4}</div>
              <div className={styles.col5}>
                {item.col5 === 'tooltip' ? (
                  <>
                    <Link href="/" className={styles['btn-col5']}>
                      적용상품
                    </Link>
                    <button type="button" {...triggerProps}>
                      <WarningCircleIcon />
                    </button>
                    {isOpen && (
                      <Tooltip
                        {...tooltipProps}
                        style={{
                          maxWidth: '30rem',
                          ...tooltipProps.style,
                        }}
                      >
                        <TooltipTitle>적용상품</TooltipTitle>
                        <TooltipDescription>
                          소프트쿨러18, 호즈키 츠치, 로우체어30 브라운,
                          헥사타프L, 기가파워랜턴씨, 플랫버너, 칼도마세트L,
                          적용상품명, 적용상품명, 적용상품명, 적용상품명,
                          적용상품명, 적용상품명, 적용상품명, 적용상품명,
                          적용상품명, 적용상품명, 적용상품명, 적용상품명,
                          적용상품명…
                        </TooltipDescription>
                      </Tooltip>
                    )}
                  </>
                ) : (
                  item.col5
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </li>
  );
};
