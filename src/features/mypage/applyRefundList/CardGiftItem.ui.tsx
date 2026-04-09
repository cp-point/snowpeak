'use client';

import clsx from 'clsx';
import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ApplyRefundList.module.scss';

import type { ComponentPropsWithRef } from 'react';

interface GiftItem {
  id: number;
  image: string;
  code?: string;
  title?: string;
  option?: string;
  quantity?: number | string;
  price?: string;
  reason?: string;
  sppt?: string;
}
interface OrderGiftItemProps extends ComponentPropsWithRef<'div'> {
  giftItems: GiftItem[];
}

export const CardGiftItem = ({ giftItems }: OrderGiftItemProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles['gift-wrap']}>
      <ul className={styles['list-ul']}>
        {giftItems.map(item => (
          <li key={item.id} className={styles['list-li']}>
            <div className={styles['list-wrap']}>
              <div className={styles.inner}>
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
                </div>
                <div className={styles.content}>
                  <span className={styles['gift-title']}>증정품</span>
                  <div className={clsx(styles.inner, styles.col)}>
                    <span className={styles.tag}>{item.code}</span>
                    <div className={styles['title-wrap']}>
                      <span className={styles.title}>{item.title}</span>
                    </div>
                    <span className={styles.option}>
                      옵션 : <span>{item.option}</span>
                      수량 : <span>{item.quantity}</span>개
                    </span>
                  </div>

                  {isPc && (
                    <>
                      <div className={styles.reason}>{item.reason}</div>
                      <div className={styles.price}>
                        {item.price}
                        <span className={styles.unit}>원</span>
                      </div>
                      <div className={styles.sppt}>
                        {item.sppt}
                        <span className={styles.unit}>SPpt</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {!isPc && (
                <div className={styles['mob-content-wrap']}>
                  <div className={styles.reason}>
                    <span className={styles['reason-label']}>취소사유 </span>
                    <span>{item.reason}</span>
                  </div>
                  <div className={styles.sppt}>
                    <span className={styles['sppt-label']}>환불예정 SPpt </span>
                    <span className={styles.num}>
                      {item.sppt}
                      <span className={styles.unit}>SPpt</span>
                    </span>
                  </div>
                  <div className={styles.price}>
                    <span className={styles['price-label']}>
                      환불 예정 금액
                    </span>
                    <div className={styles.num}>
                      {item.price}
                      <span className={styles.unit}>원</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
