'use client';

import clsx from 'clsx';
import Image from 'next/image';

import { IconButton } from '@/components/buttons/iconButton';
import { WarningCircleIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './DetailPurchaseList.module.scss';

import type { ComponentPropsWithRef, CSSProperties } from 'react';

interface GiftItem {
  id: string | number;
  image: string;
  code: string;
  title: string;
  option: string;
  quantity: number | string;
  currentPrice: string;
  checkbox?: boolean;
  btnStatus?: string;
  textStatus?: string;
  sppt?: string;
  lvpt?: string;
}
interface OrderGiftItemProps extends ComponentPropsWithRef<'div'> {
  giftItems: GiftItem[];
  checkbox?: boolean;
}

export const CardGiftItem = ({ giftItems, checkbox }: OrderGiftItemProps) => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  const isPc = useBreakpoint('pc');

  return (
    <div className={styles['gift-wrap']}>
      {giftItems.length > 0 ? (
        <ul className={styles['list-ul']}>
          {giftItems.map(item => (
            <li key={item.id} className={styles['list-li']}>
              <div className={styles['list-wrap']}>
                <div className={styles.inner}>
                  {checkbox && (
                    <div className={styles['checkbox-wrap']}>
                      <Checkbox size="small" disabled />
                    </div>
                  )}
                  <span className={styles['gift-title']}>증정품</span>
                </div>
                <div className={clsx(styles.inner, styles.reverse)}>
                  <div className={styles['img-wrap']}>
                    <Image
                      priority
                      src={item.image}
                      width={80}
                      height={80}
                      alt="product"
                      className={styles.img}
                    />
                    <div className={styles['btn-status-wrap']}>
                      <span className={styles['text-status']}>
                        {item.textStatus}
                      </span>
                      <button className={styles['btn-status']}>
                        {item.btnStatus}
                      </button>
                    </div>
                  </div>
                  <div className={styles.content}>
                    <span className={styles['gift-title']}>증정품</span>
                    <div className={clsx(styles.inner, styles.col)}>
                      <span className={styles.tag}>{item.code}</span>
                      <div className={styles['title-wrap']}>
                        <span className={styles.title}>
                          {item.title}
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
                                  maxWidth: '20rem',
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
                                  ㆍ증정품은 삭제, 수량 변경, 옵션 변경이
                                  불가능합니다.
                                  <br />
                                  ㆍ증정품 소진 시, 다른 증정품으로 대체될 수
                                  있습니다.
                                </TooltipDescription>
                              </Tooltip>
                            )}
                          </div>
                        </span>
                      </div>
                      <span className={styles.option}>
                        옵션 : <span>{item.option}</span>
                        수량 : <span>{item.quantity}</span>개
                      </span>
                    </div>
                    {isPc ? (
                      <>
                        <div className={styles.price}>
                          <div className={styles['price-current']}>
                            <span className={styles['price-num']}>
                              {item.currentPrice}
                              <span>원</span>
                            </span>
                          </div>
                        </div>
                        <div className={styles['point-wrap']}>
                          <span className={styles['point-title']}>
                            적립예정
                          </span>
                          <div className={styles['point-desc']}>
                            <span className={styles['point-num']}>
                              0<span>SPpt</span>
                            </span>
                            <span className={styles['point-num']}>
                              0<span>LVpt</span>
                            </span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className={styles['point-wrap']}>
                          <span className={styles['point-title']}>
                            적립예정
                          </span>
                          <div className={styles['point-desc']}>
                            <span className={styles['point-num']}>
                              0<span>SPpt</span>
                            </span>
                            <span className={styles['point-num']}>
                              0<span>LVpt</span>
                            </span>
                          </div>
                        </div>
                        <div className={styles.price}>
                          <div className={styles['price-current']}>
                            <span className={styles['price-num']}>
                              {item.currentPrice}
                              <span>원</span>
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                    <div className={styles['btn-status-wrap']}>
                      <span className={styles['text-status']}>
                        {item.textStatus}
                      </span>
                      <button className={styles['btn-status']}>
                        {item.btnStatus}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};
