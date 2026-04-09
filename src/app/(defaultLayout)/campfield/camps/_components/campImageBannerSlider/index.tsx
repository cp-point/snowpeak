'use client';

import { useCallback, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { PauseIcon, PlayIcon } from '@/components/icons';
import { toString } from '@/libs/compat';
import { SWIPER_COMMON_SPEED } from '@/libs/swiper';

import styles from './CampImageBannerSlider.module.scss';

import type { Swiper as SwiperType } from 'swiper';
import type { SwiperProps } from 'swiper/react';

export interface ImageBannerSlide {
  id: string;
  src: string;
}

export interface ImageBannerSliderProps extends SwiperProps {
  slides: ImageBannerSlide[];
  /** play, pause 버튼 사용 여부 */
  play?: boolean;
  /** 페이지네이션 사용 여부 */
  pagination?: boolean;
  /** 스크롤바 형태 모션 사용 여부 */
  progress?: boolean;
}

export const CampImageBannerSlider = ({
  slides,
  play,
  pagination = slides.length > 1 ? true : false,
  progress,
  ...rest
}: ImageBannerSliderProps) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType>(null);

  const toggleAutoplay = useCallback(() => {
    if (!swiperRef.current) return;

    if (isPlaying) {
      swiperRef.current.autoplay.stop();
    } else {
      swiperRef.current.autoplay.start();
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const goToSlide = useCallback((index: number) => {
    swiperRef.current?.slideTo(index);
  }, []);

  const handleSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex);
  };

  const barStyle = {
    width: `${(100 / slides.length).toString()}%`,
    translate: `${(activeIndex * 100).toString()}% 0`,
  };

  return (
    <div className={styles['image-banner-slider']}>
      <Swiper
        loop
        speed={SWIPER_COMMON_SPEED}
        autoplay={false}
        modules={[Autoplay]}
        onSwiper={swiper => {
          swiperRef.current = swiper;
        }}
        onSlideChange={handleSlideChange}
        {...rest}
      >
        {slides.map(data => (
          <SwiperSlide key={data.id}>
            <div className={styles.slide}>
              <Image
                className={styles.img}
                width={640}
                height={400}
                sizes="(max-width: 1200px) 100vw, 640px"
                src={data.src}
                alt="이미지"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={styles.controls}>
        {pagination && (
          <div className={styles.pagination}>
            {slides.map((_, index) => (
              <button
                key={index}
                className={clsx(
                  styles.item,
                  activeIndex === index && styles.active,
                )}
                onClick={() => {
                  goToSlide(index);
                }}
                aria-label={`${toString(index + 1)}번 슬라이드로 이동`}
              />
            ))}
          </div>
        )}
        {play && (
          <button
            className={styles['play-button']}
            onClick={toggleAutoplay}
            aria-label={isPlaying ? '일시정지' : '재생'}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
        )}
      </div>
      {progress && (
        <div className={styles.progress}>
          <div className={styles.bar} style={barStyle} />
        </div>
      )}
    </div>
  );
};
