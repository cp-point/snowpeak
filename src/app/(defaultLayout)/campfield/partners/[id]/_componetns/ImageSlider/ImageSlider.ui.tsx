'use client';

import { useCallback, useRef, useState } from 'react';
import clsx from 'clsx';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Arrow, PauseIcon, PlayIcon } from '@/components/icons';
import { toString } from '@/libs/compat';
import { SWIPER_COMMON_DELAY, SWIPER_COMMON_SPEED } from '@/libs/swiper';

import styles from './ImageSlider.module.scss';

import type { Swiper as SwiperType } from 'swiper';
import type { SwiperProps } from 'swiper/react';
import type { AutoplayOptions } from 'swiper/types';

export interface ImageBannerSlide {
  id: string;
  src: string;
  alt?: string;
  href?: string;
  className?: string;
}

export interface ImageBannerSliderProps extends SwiperProps {
  slides: ImageBannerSlide[];
  // renderSlide: (slide: ImageBannerSlide) => React.ReactNode;
  autoplay?: boolean | AutoplayOptions;
  /** play, pause 버튼 사용 여부 */
  play?: boolean;
  /** 페이지네이션 사용 여부 */
  pagination?: boolean;
  /** 스크롤바 형태 모션 사용 여부 */
  progress?: boolean;
  rootProps?: React.ComponentPropsWithRef<'div'>;

  slideComponent: React.ComponentType<ImageBannerSlide>;
  slideComponentDefaultProps?: Partial<ImageBannerSlide>;
  /* navigation 사용 여부 */
  navigation?: boolean;
}

export const ImageSlider = ({
  slides,
  autoplay: propAutoplay,
  play,
  pagination = slides.length > 1 ? true : false,
  progress,
  rootProps,
  slideComponent: SlideComponent,
  // slideComponentProps,
  navigation,
  ...rest
}: ImageBannerSliderProps) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType>(null);

  const { className = '', ...restRootProps } = rootProps ?? {};

  const autoplay =
    typeof propAutoplay === 'boolean'
      ? propAutoplay
      : {
          delay: SWIPER_COMMON_DELAY,
          ...(propAutoplay ?? {}),
        };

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

  const goToPrevSlide = () => {
    swiperRef.current?.slidePrev();
  };

  const goToNextSlide = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div
      className={clsx(styles['image-banner-slider'], className)}
      {...restRootProps}
    >
      <Swiper
        loop
        speed={SWIPER_COMMON_SPEED}
        autoplay={autoplay}
        modules={[Autoplay, Navigation]}
        onSwiper={swiper => {
          swiperRef.current = swiper;
        }}
        onSlideChange={handleSlideChange}
        {...rest}
      >
        {slides.map(props => (
          <SwiperSlide key={props.id}>
            <SlideComponent key={props.id} {...props} />
            {/* {renderSlide(slide)} */}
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
      {navigation && (
        <>
          <button
            className={clsx(styles['btn-slide'], styles['swiper-button-prev'])}
            aria-label="이전 슬라이드"
            onClick={() => {
              goToPrevSlide();
            }}
          >
            <Arrow direction="left" size="4rem" style={{ color: '#fff' }} />
            <span className="hide">이전</span>
          </button>
          <button
            className={clsx(styles['btn-slide'], styles['swiper-button-next'])}
            aria-label="다음 슬라이드"
            onClick={() => {
              goToNextSlide();
            }}
          >
            <Arrow direction="right" size="4rem" style={{ color: '#fff' }} />
            <span className="hide">다음</span>
          </button>
        </>
      )}
    </div>
  );
};
