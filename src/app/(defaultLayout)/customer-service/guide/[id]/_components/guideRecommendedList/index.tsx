'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';

import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { IconButton } from '@/components/buttons/iconButton';
import { Arrow } from '@/components/icons';
import { Heading } from '@/components/typography/heading';
import { SWIPER_COMMON_SPEED } from '@/libs/swiper';

import styles from './GuideRecommendedList.module.scss';

import type { Swiper as SwiperClass } from 'swiper';

export interface GuideRecommendedListData {
  id: string;
  name: string;
  imgSrc: string;
}

export const GuideRecommendedList = ({
  data,
}: {
  data: GuideRecommendedListData[];
}) => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const swiperRef = useRef<SwiperClass>(null);

  const splittedData = data.reduce(
    (acc: GuideRecommendedListData[][], curr, i) => {
      const chunkIndex = Math.floor(i / 4);
      if (!acc[chunkIndex]) {
        acc[chunkIndex] = [];
      }
      acc[chunkIndex].push(curr);
      return acc;
    },
    [],
  );

  return (
    <>
      <ContentHeader className={styles['content-header']}>
        <ContentHeaderLeft>
          <Heading size={3}>관련 제품</Heading>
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
                <figure key={index} className={styles.product}>
                  <Image
                    priority
                    src={item.imgSrc}
                    alt={item.name}
                    width={226}
                    height={226}
                    className={styles.img}
                  />
                  <figcaption className={styles.caption}>
                    {item.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};
