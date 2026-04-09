'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import { FreeMode } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Arrow } from '@/components/icons';
import { ImageBannerSlider } from '@/components/sliders/imageBannerSlider';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ProductDetailImage.module.scss';
import { ProductDetailImageItem } from './ProductDetailImageItem';

import type { SwiperClass } from 'swiper/react';

const slides = [
  {
    id: '1',
    src: '/@dummy/img/product.png',
    alt: '배너1',
  },
  {
    id: '2',
    src: '/@dummy/img/product-2.png',
    alt: '배너2',
  },
  {
    id: '3',
    src: '/@dummy/img/product.png',
    alt: '배너3',
  },
  {
    id: '4',
    src: '/@dummy/img/product.png',
    alt: '배너4',
  },
  {
    id: '5',
    src: '/@dummy/img/product-2.png',
    alt: '배너5',
  },
  {
    id: '6',
    src: '/@dummy/img/product.png',
    alt: '배너6',
  },
  {
    id: '7',
    src: '/@dummy/img/product-2.png',
    alt: '배너7',
  },
  {
    id: '8',
    src: '/@dummy/img/product.png',
    alt: '배너8',
  },
  {
    id: '9',
    src: '/@dummy/img/product-2.png',
    alt: '배너9',
  },
  {
    id: '10',
    src: '/@dummy/img/product.png',
    alt: '배너10',
  },
];

export const ProductDetailImage = ({ className }: { className?: string }) => {
  const isPc = useBreakpoint('pc');
  const [isBeginning, setIsBeginning] = useState(false);
  const [isEnd, setIsEnd] = useState(false);
  const classNames = clsx(styles['product-detail-image'], className);
  const imageBannerSwiper = useRef<SwiperClass>(null);
  const thumbnailSwiper = useRef<SwiperClass>(null);
  const isVisibleThumbnailButton = slides.length > 9;

  useEffect(() => {
    if (!thumbnailSwiper.current) return;

    setIsBeginning(thumbnailSwiper.current.isBeginning);
    setIsEnd(thumbnailSwiper.current.isEnd);
  }, []);

  return (
    <div className={classNames}>
      <ImageBannerSlider
        autoplay
        allowTouchMove
        pagination={false}
        progress={isPc ? false : true}
        slides={slides}
        onSwiper={swiper => {
          imageBannerSwiper.current = swiper;
        }}
        slideComponent={ProductDetailImageItem}
        slideComponentDefaultProps={{
          className: styles.slide,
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
            {slides.map(({ id, src, alt }, index) => (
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
