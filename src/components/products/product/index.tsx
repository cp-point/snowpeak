'use client';

import { useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { WishButton as WishButtonComponent } from '@/components/buttons/wishButton';
import { Tag } from '@/components/others/tag';

import styles from './Product.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';
import type { TagColor } from '@/components/others/tag';

const getFlagColor = (flag: string) => {
  const map = new Map<string, TagColor>([
    ['신상품', 'default'],
    ['설봉제', 'default'],
    ['COLLABO', 'default'],
    ['SALE', 'red'],
    ['LIMITED', 'gray'],
    ['매장전용', 'gray'],
  ]);

  return map.get(flag) ?? 'default';
};

export interface ProductData {
  href: Route;
  imgSrc: string;
  recommendation: string;
  count: string;
  flags: string[];
  line: string;
  name: string;
  colors: string[];
  regularPrice: string;
  discountRate: string;
  discountPrice: string;
  type: string;
  id: string;
  interestYn: boolean;
}

export interface ProductProps extends ComponentPropsWithRef<'article'> {
  data: ProductData;
}

export const Product = ({ data, className, ...rest }: ProductProps) => {
  const classNames = clsx(styles.product, className);
  const [activeColorIndex, setActiveColorIndex] = useState(0);

  return (
    <article className={classNames} {...rest}>
      <figure className={styles.thumbnail}>
        <Link className={styles['img-link']} href={data.href}>
          <Image
            src={data.imgSrc}
            alt={data.name}
            className={styles.img}
            width={800}
            height={800}
            sizes="(max-width: 1200px) 100vw, 800px"
          />
        </Link>
        {data.recommendation && (
          <Link className={styles.recommendation} href={data.href}>
            {data.recommendation}
          </Link>
        )}
        <div className={styles.flags}>
          {data.flags.map(flag => {
            return (
              <Tag size="small" key={flag} color={getFlagColor(flag)}>
                {flag}
              </Tag>
            );
          })}
        </div>
      </figure>
      <div className={styles.content}>
        <Link className={styles.title} href={data.href}>
          <span className={styles.line}>{data.line}</span>
          <span className={styles.name}>{data.name}</span>
        </Link>
        {data.colors.length > 0 && (
          <div className={styles['color-list']}>
            {data.colors.map((color, index) => (
              <button
                key={color}
                type="button"
                className={clsx(styles.color, {
                  [styles['is-active']]: activeColorIndex === index,
                })}
                style={{ backgroundColor: color }}
                onClick={() => {
                  setActiveColorIndex(index);
                }}
              />
            ))}
          </div>
        )}
        <p className={styles.price}>
          <span className={styles['regular-price']}>{data.regularPrice}</span>
          {data.discountRate && (
            <span className={styles['discount-rate']}>{data.discountRate}</span>
          )}
          <span className={styles['discount-price']}>{data.discountPrice}</span>
          <span className={styles.type}>{data.type}</span>
        </p>
      </div>
      <WishButtonComponent className={styles['wish-button']}>
        {data.count}
      </WishButtonComponent>
    </article>
  );
};
