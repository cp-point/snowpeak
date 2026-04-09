'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { IconButton } from '@/components/buttons/iconButton';
import { WarningCircleIcon } from '@/components/icons';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './MemberOrderList.module.scss';

import type { Route } from 'next/types';
import type { CSSProperties } from 'react';

export interface GiftOrderItem {
  id: string;
  href: Route;
  image: string;
  code: string;
  title: string;
  option: string;
  quantity: number;
  currentPrice: string;
  sppt: string;
  lvpt: string;
}

export const MemberOrderGiftItem = ({ data }: { data: GiftOrderItem }) => {
  const isPc = useBreakpoint('pc');
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={styles.inner}>
          <span className={styles['gift-title']}>증정품</span>
        </div>
        <div className={clsx(styles.inner, styles.reverse)}>
          <Link href={data.href} className={styles['img-wrap']}>
            <Image
              priority
              src={data.image}
              width={80}
              height={80}
              alt="product"
              className={styles.img}
            />
          </Link>
          <div className={styles.content}>
            <span className={styles['gift-title']}>증정품</span>
            <div className={clsx(styles.inner, styles.col)}>
              <span className={styles.tag}>{data.code}</span>
              <div className={styles['title-wrap']}>
                <span className={styles.title}>
                  {data.title}
                  <div className={styles['tooltip-wrap']}>
                    <IconButton
                      size="2rem"
                      {...triggerProps}
                      style={{
                        marginLeft: '0.6rem',
                      }}
                    >
                      <WarningCircleIcon />
                    </IconButton>
                    {isOpen && (
                      <Tooltip
                        {...tooltipProps}
                        style={{
                          maxWidth: '34rem',
                          ...(
                            tooltipProps as {
                              style?: CSSProperties;
                            }
                          ).style,
                        }}
                      >
                        <TooltipDescription>
                          ㆍ장바구니 상품 주문 시, 증정품은 자동 추가
                          주문됩니다.
                          <br />
                          ㆍ증정품은 삭제, 수량 변경, 옵션 변경이 불가능합니다.
                          <br />
                          ㆍ증정품 소진 시, 다른 증정품으로 대체될 수 있습니다.
                        </TooltipDescription>
                      </Tooltip>
                    )}
                  </div>
                </span>
              </div>
              <span className={styles.option}>
                옵션 : <span>{data.option}</span>
                {!isPc && (
                  <>
                    <span className={styles['option-quantity']}>
                      수량 : <span>{data.quantity}</span>개
                    </span>
                  </>
                )}
              </span>
            </div>
            {!isPc && (
              <div className={styles['point-wrap']}>
                <span className={styles['point-title']}>적립예정</span>
                <div className={styles['point-desc']}>
                  <span className={styles['point-num']}>
                    {data.sppt}
                    <span>SPpt</span>
                  </span>
                  <span className={styles['point-num']}>
                    {data.lvpt}
                    <span>LVpt</span>
                  </span>
                </div>
              </div>
            )}
            {isPc && (
              <div className={styles['quantity-wrap']}>{data.quantity}개</div>
            )}
            <div className={styles.price}>
              <div className={styles['price-current']}>
                <span className={styles['price-num']}>{data.currentPrice}</span>
              </div>
            </div>
            {isPc && (
              <div className={styles['point-wrap']}>
                <span className={styles['point-title']}>적립예정</span>
                <div className={styles['point-desc']}>
                  <span className={styles['point-num']}>
                    {data.sppt}
                    <span>SPpt</span>
                  </span>
                  <span className={styles['point-num']}>
                    {data.lvpt}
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
