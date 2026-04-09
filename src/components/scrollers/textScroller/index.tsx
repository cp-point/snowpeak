'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { Arrow } from '@/components/icons';
import { Scroller } from '@/components/scrollers/scroller';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './TextScroller.module.scss';

import type { SwiperClass } from 'swiper/react';
import type { ScrollerProps } from '@/components/scrollers/scroller';

export type TextScrollerProps = ScrollerProps;

const PcGap = 24;
const MobileGap = 20;

export const TextScroller = ({
  slides,
  defaultActiveIndex,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  className,
  ...rest
}: TextScrollerProps) => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex ?? 0);
  const [isReachBeginning, setIsReachBeginning] = useState(true);
  const [isReachEnd, setIsReachEnd] = useState(false);
  const [isOverflow, setIsOverflow] = useState(false);
  const isPc = useBreakpoint('pc');
  const currentActiveIndex = activeIndexProp ?? activeIndex;

  const classNames = {
    container: clsx(
      styles.container,
      {
        [styles['is-reach-beginning']]: isReachBeginning,
        [styles['is-reach-end']]: isReachEnd,
      },
      className,
    ),
    textScroller: clsx(styles['text-scroller']),
    slides: clsx(styles.slides),
    prevButton: clsx(styles['prev-button']),
    nextButton: clsx(styles['next-button']),
  };

  const goToNext = () => {
    swiperRef.current?.slideNext();
  };

  const goToPrev = () => {
    swiperRef.current?.slidePrev();
  };

  useEffect(() => {
    if (!swiperRef.current) return;

    const scrollerWidth = swiperRef.current.el.offsetWidth;
    const slidesWidth = swiperRef.current.slides.reduce((acc, slide) => {
      return acc + slide.offsetWidth + PcGap;
    }, 0);

    if (slidesWidth > scrollerWidth) {
      setIsOverflow(true);
    } else {
      setIsOverflow(false);
    }
  }, [slides]);

  return (
    <div className={classNames.container}>
      <Scroller
        slides={slides}
        spaceBetween={isPc ? PcGap : MobileGap}
        className={classNames.textScroller}
        activeIndex={currentActiveIndex}
        onActiveIndexChange={onActiveIndexChange}
        onSwiper={swiper => {
          swiperRef.current = swiper;
        }}
        onProgress={({ progress }) => {
          if (progress === 0) {
            if (!isReachBeginning) {
              setIsReachBeginning(true);
            }
            setIsReachEnd(false);
          } else if (progress > 0 && progress < 1) {
            if (isReachBeginning) {
              setIsReachBeginning(false);
            }
            if (isReachEnd) {
              setIsReachEnd(false);
            }
          } else {
            if (!isReachEnd) {
              setIsReachEnd(true);
            }
            setIsReachBeginning(false);
          }
        }}
        onClick={event => {
          setActiveIndex(event.clickedIndex);
        }}
        {...rest}
      />
      {isOverflow && isPc && (
        <div className={styles.controls}>
          <button
            className={classNames.prevButton}
            disabled={isReachBeginning}
            onClick={goToPrev}
          >
            <Arrow direction="left" />
          </button>
          <button
            className={classNames.nextButton}
            disabled={isReachEnd}
            onClick={goToNext}
          >
            <Arrow direction="right" />
          </button>
        </div>
      )}
    </div>
  );
};
