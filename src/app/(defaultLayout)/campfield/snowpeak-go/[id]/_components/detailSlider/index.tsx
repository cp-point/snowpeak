'use client';

import { useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useBreakpoint } from '@/libs/mediaQuery';
import { SWIPER_COMMON_SPEED } from '@/libs/swiper';

import styles from './DetailSlider.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import type { SwiperProps } from 'swiper/react';

export interface ImageBannerSlide {
  id: string;
  src: string;
  alt: string;
  href?: Route;
  className?: string;
}

export interface DetailSliderProps extends SwiperProps {
  slides: ImageBannerSlide[];
  rootProps?: ComponentPropsWithRef<'div'>;
}

export const DetailSlider = ({
  slides,
  rootProps,
  ...rest
}: DetailSliderProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType>(null);
  const isPc = useBreakpoint('pc');

  const { className = '', ...restRootProps } = rootProps ?? {};

  const handleSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex);
  };

  const barStyle = {
    width: `${(100 / slides.length).toString()}%`,
    translate: `${(activeIndex * 100).toString()}% 0`,
  };

  return (
    <div
      className={clsx(styles['detail-slider'], className)}
      {...restRootProps}
    >
      <Swiper
        loop
        speed={SWIPER_COMMON_SPEED}
        autoplay
        allowTouchMove
        pagination={false}
        modules={[Autoplay]}
        onSwiper={swiper => {
          swiperRef.current = swiper;
        }}
        onSlideChange={handleSlideChange}
        {...rest}
      >
        {slides.map(props => (
          <SwiperSlide key={props.id}>
            <div className={styles.slide}>
              <Image
                priority
                src={props.src}
                alt={props.alt}
                width={800}
                height={800}
                sizes="(max-width: 1200px) 100vw, 800px"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {!isPc && (
        <div className={styles.progress}>
          <div className={styles.bar} style={barStyle} />
        </div>
      )}
    </div>
  );
};
