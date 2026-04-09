'use client';

import { useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/buttons/button';
import { IconButton } from '@/components/buttons/iconButton';
import { WishButton } from '@/components/buttons/wishButton';
import { CloseIcon, TooltipIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { Stepper } from '@/components/inputs/stepper';
import { Tooltip } from '@/components/tooltip';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './CartList.module.scss';

import type { Route } from 'next/types';
import type { ReactNode } from 'react';

const renderIf = (condition: boolean, children: ReactNode) => {
  return condition ? children : null;
};

export interface Order {
  id: number;
  isSoldout: boolean;
  image: string;
  href: Route;
  code: string;
  subTitle: string;
  title: string;
  option: string;
  stepperQuantity: number;
  originalPrice: string;
  currentPrice: string;
  percentage: string;
  discount: string;
  totalDiscount: string;
  options: string[];
}

export interface CartListItemProps {
  item: Order;
}

export const CartListItem = ({ item }: CartListItemProps) => {
  const [isRequest, setIsRequest] = useState(false);
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <li
      className={clsx(
        styles['list-li'],
        item.isSoldout && styles['is-soldout'],
      )}
    >
      <div className={styles['list-wrap']}>
        <div className={styles.inner}>
          <div className={styles['checkbox-wrap']}>
            <Checkbox size="small" />
          </div>
          <div className={styles['icon-wrap']}>
            <IconButton size="2rem">
              <CloseIcon />
            </IconButton>
          </div>
        </div>
        <div className={clsx(styles.inner, styles.reverse)}>
          <div className={styles['img-wrap']}>
            <Link href={item.href}>
              <Image
                priority
                src={item.image}
                width={110}
                height={110}
                alt="product"
                sizes="(max-width: 1200px) 80px, 110px"
                className={styles.img}
              />
              {item.isSoldout && (
                <span className={styles['img-soldout']}>일시 품절</span>
              )}
            </Link>
            <WishButton size="1.8rem" className={styles['wish-btn']} />
            <div className={styles['btn-wrap']}>
              {!item.isSoldout ? (
                <Button size="xsmall">바로 구매</Button>
              ) : (
                <Button
                  color="gray"
                  size="xsmall"
                  onClick={() => {
                    setIsRequest(!isRequest);
                  }}
                >
                  {isRequest ? '입고 알림 취소' : '입고 알림'}
                </Button>
              )}
            </div>
          </div>
          <div className={styles.content}>
            <div className={clsx(styles.inner, styles.col)}>
              <span className={styles.tag}>{item.code}</span>
              <Link href={item.href} className={styles['title-wrap']}>
                {renderIf(
                  !!item.title,
                  <span className={styles.title}>
                    {renderIf(
                      !!item.subTitle,
                      <span className={styles['sub-title']}>
                        {item.subTitle}
                      </span>,
                    )}
                    {item.title}
                  </span>,
                )}
              </Link>
              {item.option && (
                <span className={styles.option}>
                  옵션 : <span>{item.option}</span>
                </span>
              )}
              <div className={styles['select-wrap']}>
                {renderIf(
                  item.options.length > 0,
                  <Select
                    size="xsmall"
                    defaultValue={item.options[0] || ''}
                    disabled={item.isSoldout}
                    className={styles.select}
                  >
                    {item.options.map(opt => (
                      <SelectOption key={opt} value={opt}>
                        {opt}
                      </SelectOption>
                    ))}
                  </Select>,
                )}
              </div>
            </div>
            <div className={styles['stepper-wrap']}>
              <Stepper
                size="small"
                defaultValue={item.stepperQuantity}
                min={1}
                disabled={item.isSoldout}
              />
            </div>
            <div className={styles.price}>
              <div className={styles['price-wrap']}>
                <div className={styles['price-original']}>
                  {item.originalPrice}
                </div>
                {renderIf(
                  !!item.currentPrice,
                  <div className={styles['price-current']}>
                    <span className={styles['price-discount']}>
                      {item.percentage}
                    </span>
                    <span className={styles['price-num']}>
                      {item.currentPrice}
                    </span>
                    {item.discount && item.totalDiscount && (
                      <div className={styles['tooltip-wrap']}>
                        <IconButton
                          size="2rem"
                          {...triggerProps}
                          style={{ marginLeft: '0.6rem' }}
                        >
                          <TooltipIcon />
                        </IconButton>
                        {isOpen && (
                          <Tooltip
                            {...tooltipProps}
                            style={{
                              width: '20rem',
                              ...tooltipProps.style,
                            }}
                          >
                            <span className={styles['tooltip-content']}>
                              <span className={styles['tooltip-title']}>
                                할인 내역
                              </span>
                              <span className={styles['tooltip-list']}>
                                <span className={styles['tooltip-item']}>
                                  <span
                                    className={styles['tooltip-item-title']}
                                  >
                                    상품 할인
                                  </span>
                                  <span
                                    className={styles['tooltip-item-value']}
                                  >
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
                  </div>,
                )}
              </div>
            </div>
            <div className={styles['btn-wrap']}>
              {!item.isSoldout ? (
                <Button size="xsmall">바로 구매</Button>
              ) : (
                <Button
                  color="gray"
                  size="xsmall"
                  onClick={() => {
                    setIsRequest(!isRequest);
                  }}
                >
                  {isRequest ? '입고 알림 취소' : '입고 알림'}
                </Button>
              )}
            </div>
            <div className={styles['icon-wrap']}>
              <IconButton size="2rem">
                <CloseIcon />
              </IconButton>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};
