'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import { FreeMode, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { CommentIcon } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CampStyleScroller.module.scss';

import type { SwiperClass, SwiperProps } from 'swiper/react';

interface ItemProps {
  data: Omit<CampStyleData, 'id'>;
}

const Item = ({ data }: ItemProps) => {
  const isPC = useBreakpoint('pc');
  const [isOpenDesc, setIsOpenDesc] = useState(false);

  return (
    <>
      <figure className={styles.thumbnail}>
        <Image
          src={data.src}
          alt={data.name}
          className={styles.img}
          width={326}
          height={326}
        />

        {data.booking ? (
          data.desc &&
          isOpenDesc && (
            <div className={styles['camp-desc']}>
              <div className={styles['camp-desc-txt']}>{data.desc}</div>
            </div>
          )
        ) : (
          <div className={styles['not-booking']}>
            <span className={styles.txt}>예약 불가</span>
          </div>
        )}
      </figure>
      <div className={styles.name}>{data.name}</div>
      {data.booking && data.desc && (
        <div
          className={styles.icon}
          role="button"
          tabIndex={0}
          onClick={() => {
            setIsOpenDesc(prev => !prev);
          }}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpenDesc(prev => !prev);
            }
          }}
        >
          <CommentIcon size={isPC ? '2.5rem' : '1.5rem'} />
        </div>
      )}
    </>
  );
};

interface CampStyleData {
  id: string;
  name: string;
  src: string;
  href: string;
  desc: React.ReactNode;
  booking: boolean;
}

export type CampStyleScrollerProps = Omit<
  SwiperProps,
  'onActiveIndexChange'
> & {
  data?: CampStyleData[];
  defaultActiveIndex?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  clickSlide?: (idx: number) => void;
  currentNumber: number;
};

export const CampStyleScroller = ({
  data,
  defaultActiveIndex,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  onSwiper,
  currentNumber,
  ...rest
}: CampStyleScrollerProps) => {
  const isPC = useBreakpoint('pc');
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex ?? 0);
  const [progress, setProgress] = useState(0);
  const swiperRef = useRef<SwiperClass | null>(null);
  const currentActiveIndex = activeIndexProp ?? activeIndex;

  useEffect(() => {
    if (swiperRef.current && currentActiveIndex >= 0 && data) {
      /* slideTo 위치가 불안정해서 1을 빼줌 */
      swiperRef.current.slideTo(currentActiveIndex - 1);
    }
  }, [currentActiveIndex, data]);

  return (
    <div className={styles.container}>
      <Swiper
        freeMode
        allowTouchMove
        spaceBetween={isPC ? 32 : 10}
        slidesPerView={isPC ? 4 : 2.3}
        modules={[FreeMode, Pagination]}
        onSwiper={swiper => {
          swiperRef.current = swiper;
          onSwiper?.(swiper);
        }}
        onProgress={swiper => {
          setProgress(swiper.progress);
        }}
        className={styles.scroller}
        {...rest}
      >
        {data?.map(({ id, ...product }, index) => {
          return (
            <SwiperSlide
              className={styles.slide}
              key={id}
              onClick={() => {
                if (product.booking) {
                  setActiveIndex(index);
                  onActiveIndexChange?.(index);
                }
              }}
              data-clicked-slide={currentActiveIndex === index}
            >
              <article
                className={clsx(
                  styles['camp-style-item'],
                  index === currentNumber && product.booking
                    ? styles['is-active']
                    : '',
                  !product.booking && styles['is-disabled'],
                )}
              >
                <Item data={product} />
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>
      <div className={styles.progress}>
        <div
          className={styles.bar}
          style={{ translate: `${(progress * 400).toString()}% 0` }}
        />
      </div>
    </div>
  );
};
