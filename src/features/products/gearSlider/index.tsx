'use client';

import { useRef, useState } from 'react';
import clsx from 'clsx';
import { Swiper as SwiperType } from 'swiper';

import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { IconButton } from '@/components/buttons/iconButton';
import { Arrow } from '@/components/icons';
import { ProductScroller } from '@/components/scrollers/productScroller';
import { ImageBannerSlider } from '@/components/sliders/imageBannerSlider';
import { Heading } from '@/components/typography/heading';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './GearSlider.module.scss';
import { GearSliderItem } from './GearSliderItem';

const productsData = [
  {
    id: '1',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '2',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '3',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '4',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '5',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
];

const productsData2 = [
  {
    id: '1',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product-2.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '2',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product-2.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '3',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product-2.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '4',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product-2.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '5',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product-2.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
];

export const GearSlider = ({ className }: { className?: string }) => {
  const classNames = clsx(styles['gear-slider'], className);
  const isPc = useBreakpoint('pc');
  const imageBannerSwiperRef = useRef<SwiperType>(null);
  const [scrollProducts, setScrollProducts] = useState(productsData);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const changeDirection = () => {
    if (!imageBannerSwiperRef.current) return;

    console.log(
      ' imageBannerSwiperRef.current: ',
      imageBannerSwiperRef.current,
    );

    setIsBeginning(imageBannerSwiperRef.current.isBeginning);
    setIsEnd(imageBannerSwiperRef.current.isEnd);
  };

  const prevScene = () => {
    if (!imageBannerSwiperRef.current) return;

    imageBannerSwiperRef.current.slidePrev();
    setScrollProducts(productsData);
    changeDirection();
  };

  const nextScene = () => {
    if (!imageBannerSwiperRef.current) return;

    imageBannerSwiperRef.current.slideNext();
    setScrollProducts(productsData2);
    changeDirection();
  };

  return (
    <>
      <ContentHeader className={classNames}>
        <ContentHeaderLeft>
          <Heading as="h3" size={3}>
            자연에서의 완벽한 씬
          </Heading>
        </ContentHeaderLeft>
        <ContentHeaderRight style={{ gap: '2rem' }}>
          <IconButton
            className={styles['icon-button']}
            onClick={prevScene}
            disabled={isBeginning}
          >
            <Arrow direction="left" />
          </IconButton>
          <IconButton
            className={styles['icon-button']}
            onClick={nextScene}
            disabled={isEnd}
          >
            <Arrow direction="right" />
          </IconButton>
        </ContentHeaderRight>
      </ContentHeader>
      <ImageBannerSlider
        loop={false}
        allowTouchMove={false}
        autoplay={false}
        pagination={false}
        onSwiper={swiper => {
          imageBannerSwiperRef.current = swiper;
        }}
        slides={[
          {
            id: '1',
            src: '/@dummy/img/gear-slide.jpg',
            alt: '배경1',
          },
          {
            id: '2',
            src: '/@dummy/img/gear-slide.jpg',
            alt: '배경2',
          },
        ]}
        slideComponent={GearSliderItem}
      />
      <ProductScroller
        containerProps={{
          className: styles['product-scroller'],
        }}
        spaceBetween={isPc ? 32 : 12}
        slidesPerView={isPc ? 3.41 : 2.22}
        products={scrollProducts}
      />
    </>
  );
};
