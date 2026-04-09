import { ProductSearchList } from '@/app/(defaultLayout)/products/search/_components/productSearchList';
import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { MoreButton } from '@/components/buttons/moreButton';
import { Checkbox } from '@/components/inputs/checkbox';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';

import styles from './SearchList.module.scss';

const searchProducts = [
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
    imgSrc: '/img/product/adult-thumbnail.webp',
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
    imgSrc: '/img/product/cart-thumbnail.webp',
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
    imgSrc: '/img/product/delivery-thumbnail.webp',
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
    id: '6',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/general-thumbnail.webp',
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
    id: '7',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/gift-thumbnail.webp',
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
    id: '8',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/other-thumbnail.webp',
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
    id: '9',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/point-thumbnail.webp',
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
    id: '10',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/staff-thumbnail.webp',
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
    id: '11',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/ticket-thumbnail.webp',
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
    id: '12',
    interestYn: false,
    line: '아이보리라인',
    name: '마이테이블 상품명',
    href: '/',
    imgSrc: '/img/product/vendor-thumbnail.webp',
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
    id: '13',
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
    id: '14',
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

export const SearchList = () => {
  return (
    <>
      <ContentHeader className={styles['content-header']}>
        <ContentHeaderLeft>
          <span className={styles['total-count']}>
            총 <span>67</span>건
          </span>
        </ContentHeaderLeft>
        <ContentHeaderRight>
          <Checkbox name="checkbox1" value="1" defaultChecked>
            품절상품 제외
          </Checkbox>
          <Select size="small" defaultValue="1">
            <SelectOption value="1">신제품순</SelectOption>
            <SelectOption value="2">좋아요순</SelectOption>
            <SelectOption value="3">낮은가격순</SelectOption>
            <SelectOption value="4">높은가격순</SelectOption>
            <SelectOption value="5">할인율순</SelectOption>
          </Select>
        </ContentHeaderRight>
      </ContentHeader>
      {searchProducts.length > 0 ? (
        <ProductSearchList data={searchProducts} />
      ) : (
        <EmptyPlaceholder>
          <EmptyPlaceholderWarningIcon />
          <EmptyPlaceholderDescription>
            검색 결과가 없습니다. <br />
            입력한 내용을 다시 한번 확인해 주세요.
          </EmptyPlaceholderDescription>
        </EmptyPlaceholder>
      )}
      <div className={styles.actions}>
        <MoreButton color="black" className={styles['more-button']} />
      </div>
    </>
  );
};
