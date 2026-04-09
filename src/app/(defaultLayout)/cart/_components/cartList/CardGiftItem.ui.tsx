'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { IconButton } from '@/components/buttons/iconButton';
import { WarningCircleIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './CartList.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef, CSSProperties } from 'react';

interface GiftItem {
  id: string;
  href: Route;
  image: string;
  code: string;
  title: string;
  option: string;
  quantity: string;
  currentPrice: string;
  btnStatus: string;
  status: string;
}

const GiftItem = ({ item }: { item: GiftItem }) => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={styles.inner}>
          <div className={styles['checkbox-wrap']}>
            <Checkbox size="small" disabled />
          </div>
          <span className={styles['gift-title']}>증정품</span>
        </div>
        <div className={clsx(styles.inner, styles.reverse)}>
          <div className={styles['img-wrap']}>
            <Link href={item.href}>
              <Image src={item.image} width={80} height={80} alt="product" />
            </Link>
          </div>
          <div className={styles.content}>
            <span className={styles['gift-title']}>증정품</span>
            <div className={clsx(styles.inner, styles.col)}>
              <span className={styles.tag}>{item.code}</span>
              <span className={styles['title-wrap']}>
                <span className={styles.title}>
                  <Link href={item.href}>{item.title}</Link>
                  <div className={styles['tooltip-wrap']}>
                    <IconButton
                      size="2rem"
                      {...triggerProps}
                      style={{ marginLeft: '0.6rem' }}
                    >
                      <WarningCircleIcon />
                    </IconButton>
                    {isOpen && (
                      <Tooltip
                        {...tooltipProps}
                        style={{
                          maxWidth: '40rem',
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
              </span>
              <span className={styles.option}>
                옵션 : <span>{item.option}</span>
                수량 : <span>{item.quantity}</span>
              </span>
            </div>
            <div className={styles.price}>
              <div className={styles['price-current']}>
                <span className={styles['price-num']}>{item.currentPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

interface CardGiftItemProps extends ComponentPropsWithRef<'div'> {
  giftItems: GiftItem[];
}

export const CardGiftItem = ({ giftItems, ...rest }: CardGiftItemProps) => {
  return (
    <div className={styles['gift-wrap']} {...rest}>
      {giftItems.length > 0 ? (
        <ul className={styles['list-ul']}>
          {giftItems.map(item => (
            <GiftItem item={item} key={item.id} />
          ))}
        </ul>
      ) : null}
    </div>
  );
};
