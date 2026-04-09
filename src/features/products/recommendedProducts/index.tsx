'use client';

import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ProductScroller } from '@/components/scrollers/productScroller';
import { Heading } from '@/components/typography/heading';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './RecommendedProducts.module.scss';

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

export const RecommendedProducts = () => {
  const isPc = useBreakpoint('pc');

  return (
    <>
      <ContentHeader>
        <ContentHeaderLeft>
          <Heading as="h3" size={3}>
            함께 보면 좋은 어패럴 제품
          </Heading>
        </ContentHeaderLeft>
      </ContentHeader>
      <ProductScroller
        containerProps={{
          className: styles['product-scroller'],
        }}
        spaceBetween={isPc ? 32 : 12}
        slidesPerView={isPc ? 3.41 : 2.22}
        products={productsData}
      />
    </>
  );
};
