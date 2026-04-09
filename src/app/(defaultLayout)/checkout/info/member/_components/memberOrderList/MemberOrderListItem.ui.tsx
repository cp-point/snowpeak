'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { IconButton } from '@/components/buttons/iconButton';
import { TooltipIcon } from '@/components/icons';
import { Tooltip } from '@/components/tooltip';
import { useTooltip } from '@/components/tooltip/useTooltip';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './MemberOrderList.module.scss';

import type { Route } from 'next/types';

export interface MemberOrderItem {
  id: number;
  href: Route;
  image: string;
  code: string;
  subTitle: string;
  title: string;
  option: string;
  quantity: number;
  originalPrice: string;
  currentPrice: string;
  percentage: string;
  discount: string;
  totalDiscount: string;
  sppt: string;
  lvpt: string;
}

interface OderItemProps {
  item: MemberOrderItem;
}
export const MemberOrderListItem = ({ item }: OderItemProps) => {
  const isPc = useBreakpoint('pc');
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <li key={item.id} className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={clsx(styles.inner, styles.reverse)}>
          <Link href={item.href} className={styles['img-wrap']}>
            <Image
              priority
              src={item.image}
              width={80}
              height={80}
              alt="product"
              className={styles.img}
            />
          </Link>
          <div className={styles.content}>
            <div className={clsx(styles.inner, styles.col)}>
              <span className={styles.tag}>{item.code}</span>
              <Link href={item.href} className={styles['title-wrap']}>
                <span className={styles.title}>
                  <span className={styles['sub-title']}>{item.subTitle}</span>
                  {item.title}
                </span>
              </Link>
              <span className={styles.option}>
                옵션 : <span>{item.option}</span>
                <span className={styles['option-quantity']}>
                  수량 : <span>{item.quantity}</span>개
                </span>
              </span>
              {!isPc && (
                <div className={styles['point-wrap']}>
                  <span className={styles['point-title']}>적립예정 : </span>
                  <div className={styles['point-desc']}>
                    <span className={styles['point-num']}>
                      {item.sppt}
                      <span>SPpt</span>
                    </span>
                    /
                    <span className={styles['point-num']}>
                      {item.lvpt}
                      <span>LVpt</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className={styles['quantity-wrap']}>{item.quantity}개</div>
            <div className={styles.price}>
              <div className={styles['price-original']}>
                {item.originalPrice}
              </div>
              <div className={styles['price-current']}>
                <span className={styles['price-discount']}>
                  {item.percentage}
                </span>
                <span className={styles['price-num']}>{item.currentPrice}</span>
                {item.discount && item.totalDiscount && (
                  <div className={styles['tooltip-wrap']}>
                    <IconButton
                      size="2rem"
                      {...triggerProps}
                      style={{
                        marginLeft: '0.6rem',
                      }}
                    >
                      <TooltipIcon />
                    </IconButton>
                    {isOpen && (
                      <Tooltip
                        {...tooltipProps}
                        style={{
                          minWidth: '20rem',
                          ...tooltipProps.style,
                        }}
                      >
                        <span className={styles['tooltip-content']}>
                          <span className={styles['tooltip-title']}>
                            할인 내역
                          </span>
                          <span className={styles['tooltip-list']}>
                            <span className={styles['tooltip-item']}>
                              <span className={styles['tooltip-item-title']}>
                                상품 할인
                              </span>
                              <span className={styles['tooltip-item-value']}>
                                {item.discount}
                              </span>
                            </span>
                          </span>
                          <span className={styles['tooltip-total']}>
                            <span className={styles['tooltip-total-title']}>
                              총 할인 금액
                            </span>
                            <span className={styles['tooltip-total-value']}>
                              {item.totalDiscount}
                            </span>
                          </span>
                        </span>
                      </Tooltip>
                    )}
                  </div>
                )}
              </div>
            </div>
            {isPc && (
              <div className={styles['point-wrap']}>
                <div className={styles['point-desc']}>
                  <span className={styles['point-num']}>
                    {item.sppt}
                    <span>SPpt</span>
                  </span>
                  <span className={styles['point-num']}>
                    {item.lvpt}
                    <span>LVpt</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};
