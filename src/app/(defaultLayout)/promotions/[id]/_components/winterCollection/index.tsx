'use client';

import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { IconButton } from '@/components/buttons/iconButton';
import { Arrow } from '@/components/icons';
import { ProductRow } from '@/components/products/productRow';
import { Heading } from '@/components/typography/heading';
import { useBreakpoint } from '@/libs/mediaQuery';
import { SWIPER_COMMON_SPEED } from '@/libs/swiper';

import styles from './WinterCollection.module.scss';

import type { Swiper as SwiperClass } from 'swiper';
import type { ProductRowData } from '@/components/products/productRow';

export interface WinterCollectionProps {
  data: ProductRowData[];
}

export const WinterCollection = ({ data }: WinterCollectionProps) => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const swiperRef = useRef<SwiperClass>(null);
  const isPc = useBreakpoint('pc');

  const chunkSize = isPc ? 6 : 3;

  const splittedData = data.reduce((acc: ProductRowData[][], curr, i) => {
    const chunkIndex = Math.floor(i / chunkSize);
    if (!acc[chunkIndex]) {
      acc[chunkIndex] = [];
    }
    acc[chunkIndex].push(curr);
    return acc;
  }, []);

  return (
    <>
      <ContentHeader className={styles['content-header']}>
        <ContentHeaderLeft>
          <Heading size={3}>WINTER COLLERCTION</Heading>
        </ContentHeaderLeft>
        <ContentHeaderRight>
          <IconButton
            className={styles['icon-button']}
            disabled={isBeginning}
            onClick={() => {
              swiperRef.current?.slidePrev();
              setIsBeginning(swiperRef.current?.isBeginning ?? true);
              setIsEnd(swiperRef.current?.isEnd ?? false);
            }}
          >
            <Arrow direction="left" />
          </IconButton>
          <IconButton
            className={styles['icon-button']}
            disabled={isEnd}
            onClick={() => {
              swiperRef.current?.slideNext();
              setIsBeginning(swiperRef.current?.isBeginning ?? true);
              setIsEnd(swiperRef.current?.isEnd ?? false);
            }}
          >
            <Arrow direction="right" />
          </IconButton>
        </ContentHeaderRight>
      </ContentHeader>
      <Swiper
        speed={SWIPER_COMMON_SPEED}
        className={styles['product-list']}
        onSwiper={swiper => {
          swiperRef.current = swiper;
        }}
      >
        {splittedData.map((items, index) => (
          <SwiperSlide key={index}>
            <div className={styles['product-item']}>
              {items.map((item, index) => (
                <ProductRow
                  data={item}
                  className={styles.product}
                  key={index}
                />
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};
