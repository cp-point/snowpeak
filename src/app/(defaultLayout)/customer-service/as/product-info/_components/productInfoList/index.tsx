import clsx from 'clsx';
import Image from 'next/image';

import { CloseIcon } from '@/components/icons';

import styles from './ProductInfoList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface ProductInfoListItemType {
  image: string;
  code: string;
  title: string;
  purchaseSource: string;
  purchaseDate: string;
}

export interface ProductInfoListProps extends ComponentPropsWithRef<'ul'> {
  items?: ProductInfoListItemType[];
}

export const ProductInfoList = ({
  items,
  className,
  ...rest
}: ProductInfoListProps) => {
  const classNames = clsx(styles.list, className);

  return (
    <ul className={classNames} {...rest}>
      {items?.map((item, index) => (
        <li className={styles['list-item']} key={`product-${index.toString()}`}>
          <div className={styles['img-wrap']}>
            <Image src={item.image} width={68} height={68} alt="상품 이미지" />
          </div>
          <div className={styles.content}>
            <div className={styles['title-wrap']}>
              <p className={styles.code}>{item.code || '-'}</p>
              <p className={styles.title}>{item.title}</p>
            </div>
            <dl className={styles.info}>
              <div className={styles['info-item']}>
                <dt>구매처</dt>
                <dd>{item.purchaseSource || '-'}</dd>
              </div>
              <div className={styles['info-item']}>
                <dt>구매일</dt>
                <dd>{item.purchaseDate || '-'}</dd>
              </div>
            </dl>
          </div>
          <div className={styles['btn-wrap']}>
            <button className={styles['close-btn']}>
              <CloseIcon size="1.6rem" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};
