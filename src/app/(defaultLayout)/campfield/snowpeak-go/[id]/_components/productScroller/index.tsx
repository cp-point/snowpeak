'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { FreeMode, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ProductScroller.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';
import type { SwiperClass, SwiperProps, SwiperSlideProps } from 'swiper/react';

export interface ProductData {
  id: string;
  href: Route;
  imgSrc: string;
  name: string;
  type: string;
}

export type ProductScrollerSlideProps = SwiperSlideProps;

export type ProductScrollerProps = Omit<SwiperProps, 'onActiveIndexChange'> & {
  products?: ProductData[];
  defaultActiveIndex?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  containerProps?: ComponentPropsWithRef<'div'>;
  slideProps?: ProductScrollerSlideProps;
};

export const ProductScroller = ({
  products,
  defaultActiveIndex,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  className,
  onSwiper,
  slideProps,
  containerProps,
  ...rest
}: ProductScrollerProps) => {
  const isPc = useBreakpoint('pc');
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex ?? 0);
  const [progress, setProgress] = useState(0);
  const swiperRef = useRef<SwiperClass | null>(null);
  const {
    className: slideClassName,
    onClick: onSlideClick,
    ...restSlideProps
  } = slideProps ?? {};
  const { className: containerClassName, ...restContainerProps } =
    containerProps ?? {};
  const classNames = {
    container: clsx(styles.container, containerClassName),
    scroller: clsx(styles.scroller, className),
    slide: clsx(styles.slide, slideClassName),
  };
  const currentActiveIndex = activeIndexProp ?? activeIndex;

  useEffect(() => {
    if (swiperRef.current && currentActiveIndex >= 0 && products) {
      /* slideTo 위치가 불안정해서 1을 빼줌 */
      swiperRef.current.slideTo(currentActiveIndex - 1);
    }
  }, [currentActiveIndex, products]);

  return (
    <div className={classNames.container} {...restContainerProps}>
      <Swiper
        freeMode
        allowTouchMove
        spaceBetween={isPc ? 32 : 12}
        slidesPerView={isPc ? 3.5 : 2.22}
        modules={[FreeMode, Pagination]}
        onSwiper={swiper => {
          swiperRef.current = swiper;
          onSwiper?.(swiper);
        }}
        onProgress={swiper => {
          setProgress(swiper.progress);
        }}
        className={classNames.scroller}
        {...rest}
      >
        {products?.map((product, index) => {
          return (
            <SwiperSlide
              className={classNames.slide}
              key={product.id}
              onClick={event => {
                setActiveIndex(index);
                onActiveIndexChange?.(index);
                onSlideClick?.(event);
              }}
              data-clicked-slide={currentActiveIndex === index}
              {...restSlideProps}
            >
              <article className={styles.product}>
                <Link href={product.href} className={styles['product-link']}>
                  <figure className={styles['product-image']}>
                    <Image
                      width={206}
                      height={206}
                      src={product.imgSrc}
                      alt={product.name}
                      className={styles['product-image-img']}
                    />
                  </figure>
                  <div className={styles['product-info']}>
                    <p className={styles['product-info-type']}>
                      {product.type}
                    </p>
                    <h3 className={styles['product-info-title']}>
                      {product.name}
                    </h3>
                  </div>
                </Link>
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>
      <div className={styles.progress}>
        <div
          className={styles.bar}
          style={{ translate: `${(progress * 400).toString()}% 0` }}
        />
      </div>
    </div>
  );
};
