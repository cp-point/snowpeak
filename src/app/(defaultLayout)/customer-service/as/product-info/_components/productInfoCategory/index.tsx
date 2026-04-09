'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { FreeMode, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ProductInfoCategory.module.scss';

import type { ReactNode } from 'react';
import type { SwiperClass, SwiperProps, SwiperSlideProps } from 'swiper/react';

export type ProductInfoCategorySlideProps = SwiperSlideProps;
export type ProductInfoCategoryProps = Omit<
  SwiperProps,
  'onActiveIndexChange'
> & {
  slides?: { id: string; label: ReactNode }[];
  defaultActiveIndex?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  slideProps?: ProductInfoCategorySlideProps;
};

export const ProductInfoCategory = ({
  slides,
  defaultActiveIndex,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  className,
  onSwiper,
  slideProps,
  ...rest
}: ProductInfoCategoryProps) => {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex ?? 0);
  const swiperRef = useRef<SwiperClass | null>(null);
  const {
    className: slideClassName,
    onClick: onSlideClick,
    ...restSlideProps
  } = slideProps ?? {};
  const classNames = {
    scroller: clsx(styles['product-info-category'], className),
    slide: clsx(styles.slide, slideClassName),
    button: styles.button,
  };
  const currentActiveIndex = activeIndexProp ?? activeIndex;
  const isPc = useBreakpoint('pc');

  useEffect(() => {
    if (swiperRef.current && currentActiveIndex >= 0 && slides) {
      /* slideTo 위치가 불안정해서 1을 빼줌 */
      swiperRef.current.slideTo(currentActiveIndex - 1);
    }
  }, [currentActiveIndex, slides]);

  return (
    <Swiper
      direction={isPc ? 'vertical' : 'horizontal'}
      spaceBetween={8}
      freeMode
      allowTouchMove
      slidesPerView="auto"
      modules={[FreeMode, Pagination]}
      onSwiper={swiper => {
        swiperRef.current = swiper;
        onSwiper?.(swiper);
      }}
      className={classNames.scroller}
      {...rest}
    >
      {slides?.map(({ id, label }, index) => (
        <SwiperSlide
          className={classNames.slide}
          key={id}
          onClick={event => {
            setActiveIndex(index);
            onActiveIndexChange?.(index);
            onSlideClick?.(event);
          }}
          data-clicked-slide={currentActiveIndex === index}
          {...restSlideProps}
        >
          <div role="button" tabIndex={0} className={classNames.button}>
            {label}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
