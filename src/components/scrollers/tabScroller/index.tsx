'use client';

import { useRef, useState } from 'react';
import clsx from 'clsx';

import { Scroller } from '@/components/scrollers/scroller';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './TabScroller.module.scss';

import type { SwiperClass } from 'swiper/react';
import type { ScrollerProps } from '@/components/scrollers/scroller';

export type TabScrollerProps = ScrollerProps;

export const TabScroller = ({
  slides,
  defaultActiveIndex,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  className,
  ...rest
}: TabScrollerProps) => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex ?? 0);
  const [isReachBeginning, setIsReachBeginning] = useState(true);
  const [isReachEnd, setIsReachEnd] = useState(false);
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
    tabScroller: clsx(styles['tab-scroller']),
    slides: clsx(styles.slides),
  };

  return (
    <div className={classNames.container}>
      <Scroller
        slides={slides}
        spaceBetween={isPc ? 24 : 20}
        className={classNames.tabScroller}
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
    </div>
  );
};
