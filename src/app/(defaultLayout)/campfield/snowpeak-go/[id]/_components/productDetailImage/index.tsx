'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import { FreeMode } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { DetailSlider } from '@/app/(defaultLayout)/campfield/snowpeak-go/[id]/_components/detailSlider';
import { Arrow } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ProductDetailImage.module.scss';

import type { SwiperClass } from 'swiper/react';
import type { ImageBannerSlide } from '@/app/(defaultLayout)/campfield/snowpeak-go/[id]/_components/detailSlider';

export interface ProductDetailImageProps {
  data: ImageBannerSlide[];
  className?: string;
}

export const ProductDetailImage = ({
  data,
  className,
}: ProductDetailImageProps) => {
  const isPc = useBreakpoint('pc');
  const [isBeginning, setIsBeginning] = useState(false);
  const [isEnd, setIsEnd] = useState(false);
  const classNames = clsx(styles['product-detail-image'], className);
  const imageBannerSwiper = useRef<SwiperClass>(null);
  const thumbnailSwiper = useRef<SwiperClass>(null);
  const isVisibleThumbnailButton = data.length > 9;

  useEffect(() => {
    if (!thumbnailSwiper.current) return;

    setIsBeginning(thumbnailSwiper.current.isBeginning);
    setIsEnd(thumbnailSwiper.current.isEnd);
  }, []);

  return (
    <div className={classNames}>
      <DetailSlider
        slides={data}
        onSwiper={swiper => {
          imageBannerSwiper.current = swiper;
        }}
      />
      {isPc && (
        <div className={styles['thumbnail-list']}>
          {isVisibleThumbnailButton && (
            <button
              disabled={isBeginning}
              className={styles['thumbnail-button']}
              onClick={() => {
                if (!thumbnailSwiper.current) return;

                thumbnailSwiper.current.slidePrev();
                setIsBeginning(thumbnailSwiper.current.isBeginning);
                setIsEnd(thumbnailSwiper.current.isEnd);
              }}
            >
              <Arrow direction="up" />
            </button>
          )}
          <Swiper
            freeMode
            spaceBetween={20}
            slidesPerView={'auto'}
            direction={'vertical'}
            modules={[FreeMode]}
            onSwiper={swiper => {
              thumbnailSwiper.current = swiper;
            }}
            className={styles['thumbnail-swiper']}
          >
            {data.map(({ id, src, alt }, index) => (
              <SwiperSlide
                key={id}
                className={styles['thumbnail-item']}
                onClick={() => {
                  imageBannerSwiper.current?.slideTo(index);
                }}
              >
                <button className={styles.thumbnail}>
                  <Image priority src={src} alt={alt} width={60} height={60} />
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
          {isVisibleThumbnailButton && (
            <button
              disabled={isEnd}
              className={styles['thumbnail-button']}
              onClick={() => {
                if (!thumbnailSwiper.current) return;

                thumbnailSwiper.current.slideNext();
                setIsBeginning(thumbnailSwiper.current.isBeginning);
                setIsEnd(thumbnailSwiper.current.isEnd);
              }}
            >
              <Arrow direction="down" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
