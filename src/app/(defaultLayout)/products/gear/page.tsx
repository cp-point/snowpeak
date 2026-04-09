'use client';

import { useEffect, useState } from 'react';

import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderRight } from '@/layouts/pageHeader/PageHeaderRight.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBanner } from '@/layouts/topArea/TopAreaBanner.ui';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { MdPick } from '@/features/products/mdPick';
import { MdPickBox } from '@/features/products/mdPick/MdPickBox.ui';
import { MdPickContent } from '@/features/products/mdPick/MdPickContent.ui';
import { MdPickDescription } from '@/features/products/mdPick/MdPickDescription.ui';
import { MdPickTitle } from '@/features/products/mdPick/MdPickTitle.ui';
import { CategoryExhibitionBanner } from '@/components/banners/categoryExhibitionBanner';
import { MoreButton } from '@/components/buttons/moreButton';
import { TextButtonLink } from '@/components/buttons/textButton/TextButtonLink.ui';
import { LinkArrow, SearchIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { CheckboxGroup } from '@/components/inputs/checkbox/CheckboxGroup.ui';
import { SearchBox } from '@/components/inputs/searchBox';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { ProductList } from '@/components/list/productList';
import { ProductListItem } from '@/components/list/productList/ProductListItem.ui';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';
import { Product } from '@/components/products/product';
import { ProductScroller } from '@/components/scrollers/productScroller';
import { TextScroller } from '@/components/scrollers/textScroller';
import { ImageBannerSlider } from '@/components/sliders/imageBannerSlider';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

const slides = [
  { id: '전체', label: '전체' },
  { id: 'New Product', label: 'New Product' },
  { id: '설봉제 한정 상품', label: '설봉제 한정 상품' },
  { id: 'Online Limited', label: 'Online Limited' },
  { id: '텐트', label: '텐트' },
  { id: '쉘터', label: '쉘터' },
  { id: '타프', label: '타프' },
  { id: '텐트&타프 옵션', label: '텐트&타프 옵션' },
  { id: '테이블', label: '테이블' },
  { id: '체어', label: '체어' },
  { id: '슬리핑 기어', label: '슬리핑 기어' },
  { id: '수납가방', label: '수납가방' },
  { id: '필드기어', label: '필드기어' },
  { id: '캠핑용품', label: '캠핑용품' },
  { id: '조명용품', label: '조명용품' },
  { id: '쿨러백', label: '쿨러백' },
  { id: '그릴&화로', label: '그릴&화로' },
  { id: '키친용품', label: '키친용품' },
  { id: '침구류', label: '침구류' },
  { id: '액세서리', label: '액세서리' },
  { id: '아웃도어웨어', label: '아웃도어웨어' },
  { id: '신발', label: '신발' },
  { id: '패션소품', label: '패션소품' },
  { id: '계절용품', label: '계절용품' },
];

const productScrollerProducts = [
  {
    id: '1',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '“컴팩트한 제품으로 소형차에서도 수납하기 좋아요.”',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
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
    recommendation: '“컴팩트한 제품으로 소형차에서도 수납하기 좋아요.”',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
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
    recommendation: '“컴팩트한 제품으로 소형차에서도 수납하기 좋아요.”',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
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
    recommendation: '“컴팩트한 제품으로 소형차에서도 수납하기 좋아요.”',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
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
    recommendation: '“컴팩트한 제품으로 소형차에서도 수납하기 좋아요.”',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
];

const productListProducts = [
  {
    id: '1',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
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
    colors: ['#000', 'red', '#56574b', '#fff'],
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
    imgSrc: '/img/product/adult-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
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
    imgSrc: '/img/product/cart-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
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
    imgSrc: '/img/product/delivery-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '6',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/general-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '7',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/gift-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '8',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/other-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '9',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/point-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '10',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/staff-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '11',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/ticket-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '12',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/vendor-thumbnail.webp',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '13',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
  {
    id: '14',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
    colors: ['#000', 'red', '#56574b', '#fff'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '일시 품절',
    count: '100',
  },
];

const Products = () => {
  const isPC = useBreakpoint('pc');
  const [isOpenSearchBox, setIsOpenSearchBox] = useState(false);

  useEffect(() => {
    if (isPC && isOpenSearchBox) {
      setIsOpenSearchBox(false);
    }
  }, [isOpenSearchBox, isPC]);

  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb
          data={[
            { id: 'Home', label: 'Home', href: '/' },
            { id: 'Shop', label: 'Shop', href: '/' },
            { id: 'Gear', label: 'Gear', href: '/' },
          ]}
        />
        <TopAreaBanner
          src="/@dummy/img/top-banner.jpg"
          alt="shop banner"
          width={1920}
          height={210}
        />
      </TopArea>
      <MainContainer>
        <PageHeader>
          <PageHeaderLeft>
            <PageHeaderTitle>Gear</PageHeaderTitle>
          </PageHeaderLeft>
          <PageHeaderRight>
            <SearchBox
              variant="underline"
              placeholder="찾으시는 상품을 입력해 주세요."
              style={{ width: '32.6rem' }}
            />
          </PageHeaderRight>
        </PageHeader>
        {isOpenSearchBox && (
          <SearchBox
            variant="underline"
            placeholder="찾으시는 상품을 입력해 주세요."
            className={styles['search-box']}
            onSearch={() => {
              setIsOpenSearchBox(false);
            }}
          />
        )}
        {!isOpenSearchBox && (
          <ContentHeader className={styles['content-header']}>
            <ContentHeaderLeft className={styles['content-header-left']}>
              <TextScroller slides={slides} />
            </ContentHeaderLeft>
            <ContentHeaderRight className={styles['content-header-right']}>
              <TextButtonLink href="/" color="black">
                기획전 <span className="visible-pc">보러가기</span>
                <LinkArrow />
              </TextButtonLink>
              {!isPC && (
                <button
                  className={styles['search-icon-button']}
                  onClick={() => {
                    setIsOpenSearchBox(prev => !prev);
                  }}
                >
                  <SearchIcon />
                </button>
              )}
            </ContentHeaderRight>
          </ContentHeader>
        )}
        <MdPick>
          <MdPickBox>
            <MdPickTitle>MD&apos;s Pick</MdPickTitle>
            <MdPickDescription>
              스노우피크에서 제안하는 <br className="visible-pc" />
              MD들의 스타일을 만나보세요.
            </MdPickDescription>
          </MdPickBox>
          <MdPickContent>
            <ProductScroller products={productScrollerProducts} />
          </MdPickContent>
        </MdPick>
        <ContentHeader>
          <ContentHeaderRight>
            <CheckboxGroup>
              <Checkbox size="small" value="품절상태 제외">
                품절상태 제외
              </Checkbox>
            </CheckboxGroup>
            <Select size="xsmall" defaultValue="신제품순">
              <SelectOption value="신제품순">신제품순</SelectOption>
              <SelectOption value="좋아요순">좋아요순</SelectOption>
              <SelectOption value="낮은가격순">낮은가격순</SelectOption>
              <SelectOption value="높은가격순">높은가격순</SelectOption>
              <SelectOption value="할인율순">할인율순</SelectOption>
            </Select>
          </ContentHeaderRight>
        </ContentHeader>
        {productListProducts.length ? (
          <ProductList>
            {productListProducts.map(product => (
              <ProductListItem key={product.id}>
                <Product data={product} />
              </ProductListItem>
            ))}
          </ProductList>
        ) : (
          <EmptyPlaceholder>
            <EmptyPlaceholderWarningIcon />
            <EmptyPlaceholderDescription>
              등록된 상품이 없습니다.
            </EmptyPlaceholderDescription>
          </EmptyPlaceholder>
        )}

        <MoreButton color="black" className={styles['more-button']} />
        <ImageBannerSlider
          slides={[
            {
              id: '1',
              src: '/@dummy/img/category-exhibition-banner.jpg',
              alt: '배너1',
              href: '/',
            },
            {
              id: '2',
              src: '/@dummy/img/category-exhibition-banner.jpg',
              alt: '배너2',
              href: '/',
            },
            {
              id: '3',
              src: '/@dummy/img/category-exhibition-banner.jpg',
              alt: '배너3',
              href: '/',
            },
          ]}
          slideComponent={CategoryExhibitionBanner}
          className={styles['banner-slider']}
        />
      </MainContainer>
    </Main>
  );
};

export default Products;
