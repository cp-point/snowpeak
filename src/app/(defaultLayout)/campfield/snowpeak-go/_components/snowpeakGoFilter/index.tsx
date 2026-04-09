'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { FreeMode, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import styles from './SnowpeakGoFilter.module.scss';

import type { SwiperClass, SwiperProps, SwiperSlideProps } from 'swiper/react';

export type ScrollerSlideProps = SwiperSlideProps;

export interface SnowpeakGoFilterData {
  id: string;
  label: string;
}

export type SnowpeakGoFilterProps = Omit<SwiperProps, 'onActiveIndexChange'> & {
  data: SnowpeakGoFilterData[];
  defaultActiveIndex?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  slideProps?: ScrollerSlideProps;
};

export const SnowpeakGoFilter = ({
  data,
  defaultActiveIndex,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  className,
  onSwiper,
  slideProps,
  ...rest
}: SnowpeakGoFilterProps) => {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex ?? 0);
  const swiperRef = useRef<SwiperClass | null>(null);
  const {
    className: slideClassName,
    onClick: onSlideClick,
    ...restSlideProps
  } = slideProps ?? {};
  const classNames = {
    scroller: clsx(styles.scroller, className),
    slide: clsx(styles.slide, slideClassName),
  };
  const currentActiveIndex = activeIndexProp ?? activeIndex;

  useEffect(() => {
    if (swiperRef.current && currentActiveIndex) {
      /* slideTo 위치가 불안정해서 1을 빼줌 */
      swiperRef.current.slideTo(currentActiveIndex - 1);
    }
  }, [currentActiveIndex, data]);

  return (
    <Swiper
      freeMode
      allowTouchMove
      spaceBetween={24}
      slidesPerView="auto"
      modules={[FreeMode, Pagination]}
      onSwiper={swiper => {
        swiperRef.current = swiper;
        onSwiper?.(swiper);
      }}
      className={classNames.scroller}
      {...rest}
    >
      {data.map(({ id, label }, index) => (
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
          <div
            role="button"
            tabIndex={0}
            className={clsx(styles.button, {
              [styles['is-selected']]: activeIndex === index,
            })}
          >
            {label}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
