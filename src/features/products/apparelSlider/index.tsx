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

import styles from './ApparelSlider.module.scss';
import { ApparelSliderItem } from './ApparelSliderItem';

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

export const ApparelSlider = ({ className }: { className?: string }) => {
  const classNames = clsx(styles['apparel-slider'], className);
  const isPc = useBreakpoint('pc');
  const imageBannerSwiperRef = useRef<SwiperType>(null);
  const [scrollProducts, setScrollProducts] = useState(productsData);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const changeDirection = () => {
    if (!imageBannerSwiperRef.current) return;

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
            자연과 연결되는 일상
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
      <div className={styles.container}>
        <ImageBannerSlider
          loop={false}
          pagination
          allowTouchMove={false}
          autoplay={false}
          onSwiper={swiper => {
            imageBannerSwiperRef.current = swiper;
          }}
          slides={[
            {
              id: '1',
              src: '/@dummy/img/apparel-slide.jpg',
              alt: '배경1',
            },
            {
              id: '2',
              src: '/@dummy/img/apparel-slide.jpg',
              alt: '배경2',
            },
          ]}
          slideComponent={ApparelSliderItem}
          rootProps={{
            className: styles['image-banner-slider'],
          }}
        />
        <div className={styles.content}>
          <div className={styles.styling}>
            <h4>styling</h4>
            <ul>
              <li>
                <strong>[모델]</strong>
                20대 | 158cm | 평상시 착용 사이즈 S or M
              </li>
              <li>
                <strong>[메인 아이템]</strong>
                제품명 : FR 2L Down Coat / 사이즈 : S / 색상 : Black
              </li>
              <li>
                <strong>[아이템]</strong>
                제품명 : FR 2L Down Coat / 사이즈 : S / 색상 : Black
              </li>
            </ul>
          </div>
          <ProductScroller
            containerProps={{
              className: styles['product-scroller'],
            }}
            spaceBetween={isPc ? 32 : 12}
            slidesPerView={isPc ? 1.7 : 2.22}
            products={scrollProducts}
          />
        </div>
      </div>
    </>
  );
};
