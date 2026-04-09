import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import styles from './PointOrderList.module.scss';

import type { Route } from 'next/types';

export interface PointOrderItem {
  id: number;
  href: Route;
  image: string;
  code: string;
  subTitle: string;
  title: string;
  option: string;
  quantity: number;
  currentPrice: string;
}

interface OderItemProps {
  item: PointOrderItem;
}
export const PointOrderListItem = ({ item }: OderItemProps) => {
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
            </div>
            <div className={styles['quantity-wrap']}>{item.quantity}개</div>
            <div className={styles.price}>
              <div className={styles['price-wrap']}>
                <div className={styles['price-current']}>
                  <span className={styles['price-num']}>
                    {item.currentPrice}
                    <span className={styles['price-unit']}>SPpt</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};
