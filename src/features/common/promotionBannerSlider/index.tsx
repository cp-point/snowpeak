'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Tag } from '@/components/others/tag';
import { toString } from '@/libs/compat';
import { SWIPER_COMMON_DELAY, SWIPER_COMMON_SPEED } from '@/libs/swiper';

import styles from './PromotionBannerSlider.module.scss';

import type { SwiperClass } from 'swiper/react';

const data = [
  {
    id: '1',
    title: 'WINTER ITEM UP TO 40%',
    description: '기획전 내용 어패럴 제품 최대 40% OFF',
    tag: 'Apparel',
    date: '24.01.01 ~ 24.12.31',
    img: '/@dummy/img/product-2.png',
    href: '/',
  },
  {
    id: '2',
    title: 'WINTER ITEM UP TO 40%',
    description: '기획전 내용 어패럴 제품 최대 40% OFF',
    tag: 'Apparel',
    date: '24.01.01 ~ 24.12.31',
    img: '/@dummy/img/product-2.png',
    href: '/',
  },
];

export const PromotionBannerSlider = ({
  className,
}: {
  className?: string;
}) => {
  const classNames = clsx(styles['promotion-banner-slider'], className);
  const [isActiveIndex, setIsActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperClass>(null);

  const handleSlideChange = useCallback(() => {
    if (!swiperRef.current) return;

    setIsActiveIndex(swiperRef.current.realIndex);
  }, []);

  const goToSlide = useCallback((index: number) => {
    swiperRef.current?.slideTo(index);
  }, []);

  useEffect(() => {
    if (!swiperRef.current) return;

    swiperRef.current.on('slideChange', handleSlideChange);
    return () => {
      if (!swiperRef.current) return;

      swiperRef.current.off('slideChange', handleSlideChange);
    };
  }, [handleSlideChange]);
  return (
    <>
      <div className={classNames}>
        <Swiper
          loop
          speed={SWIPER_COMMON_SPEED}
          autoplay={{
            delay: SWIPER_COMMON_DELAY,
          }}
          modules={[Autoplay]}
          onSwiper={swiper => {
            swiperRef.current = swiper;
          }}
          className={styles.slider}
        >
          {data.map(slide => (
            <SwiperSlide key={slide.id}>
              <Link href="/" className={styles.slide} key={slide.id}>
                <div className={styles.img}>
                  <Image
                    src="/@dummy/img/product-2.png"
                    alt="제품 이미지"
                    width={1600}
                    height={1600}
                    sizes="(max-width: 1200px) 100px, 140px"
                  />
                </div>
                <div className={styles.content}>
                  <div className={styles.top}>
                    <Tag className={styles.tag}>{slide.tag}</Tag>
                    <span className={styles.date}>{slide.date}</span>
                  </div>
                  <h3 className={styles.title}>{slide.title}</h3>
                  <p className={styles.description}>{slide.description}</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={styles.controls}>
          <div className={styles.pagination}>
            {data.map((_, index) => (
              <button
                key={index}
                className={clsx(
                  styles.item,
                  isActiveIndex === index && styles['is-active'],
                )}
                onClick={() => {
                  goToSlide(index);
                }}
                aria-label={`${toString(index + 1)}번 슬라이드로 이동`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
