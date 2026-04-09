'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ApplyRefundList.module.scss';

import type { ReactNode } from 'react';

export interface Order {
  id?: number;
  image?: string;
  href?: string;
  isSoldout?: boolean;
  code?: string;
  title?: string;
  subTitle?: string;
  option?: string;
  quantity?: number;
  reason?: string;
  price?: string;
  sppt?: ReactNode;
}
interface OderItemProps {
  item: Order;
}
export const ApplyRefundListItem = ({ item }: OderItemProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={clsx(styles.inner, styles.reverse)}>
          <div className={styles['img-wrap']}>
            <Link href="/">
              {item.image && (
                <Image
                  priority
                  src={item.image}
                  width={80}
                  height={80}
                  alt="product"
                  className={styles.img}
                />
              )}
            </Link>
          </div>
          <div className={styles.content}>
            <div className={clsx(styles.inner, styles.col)}>
              <span className={styles.tag}>{item.code}</span>
              <div className={styles['title-wrap']}>
                <Link href="/">
                  <span className={styles.title}>
                    <span className={styles['sub-title']}>{item.subTitle}</span>
                    {item.title}
                  </span>
                </Link>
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
                <div className={styles.sppt}>{item.sppt}</div>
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
              <span>{item.sppt}</span>
            </div>
            <div className={styles.price}>
              <span className={styles['price-label']}>환불 예정 금액</span>
              <div>
                <span className={styles.num}>{item.price}</span>원
              </div>
            </div>
          </div>
        )}
      </div>
    </li>
  );
};
