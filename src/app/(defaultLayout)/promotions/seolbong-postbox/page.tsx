import { BoardDetail } from '@/app/(defaultLayout)/promotions/[id]/_components/boardDetail';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';

import { RecommendedProducts } from './_components/recommendedProducts';
import styles from './page.module.scss';
import { RecommendedProducts2 } from './_components/recommendedProducts2';
import { RecommendedProducts3 } from './_components/recommendedProducts3';

import type { BoardDetailData } from '@/app/(defaultLayout)/promotions/[id]/_components/boardDetail';

const data: BoardDetailData = {
  title: '설봉전시회',
  subTitle:
    '빛으로 그린 회복의 장면들, 스노우피크와 함께한 순간들을 보여주세요.',
  date: '2024.01.01 00:00 ~ 2024.12.31 23:59',
  type: 'gear',
  editorContent:
    '<div class="img"><img src="/img/promotions/seolbong-postbox-pc.png" alt="설봉우체통" class="crop-1400-img"/></div>',
};

const breadcrumb = [
  { id: '1', label: 'Home', href: '/' },
  { id: '2', label: 'Shop', href: '/products/gear' },
  { id: '3', label: '기획전', href: '/promotions' },
];

const recommendedProductsData = [
  {
    id: '1',
    interestYn: false,
    line: '',
    name: '티탄싱글머그 220',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: ['#000', 'red', 'blue'],
    regularPrice: '226,000',
    discountRate: '10%',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '2',
    interestYn: false,
    line: '',
    name: '티탄싱글머그 220',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: ['#000'],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '3',
    interestYn: false,
    line: '',
    name: '티탄싱글머그 220',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: ['#000'],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '4',
    interestYn: false,
    line: '',
    name: '티탄싱글머그 220',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: ['#000'],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '5',
    interestYn: false,
    line: '',
    name: '티탄싱글머그 220',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: ['#000'],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
];

const recommendedProducts2Data = [
  {
    id: '1',
    interestYn: false,
    line: '',
    name: '호즈키 유키',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '139,000',
    type: '',
    count: '123',
  },
  {
    id: '2',
    interestYn: false,
    line: '',
    name: '호즈키 유키',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '3',
    interestYn: false,
    line: '',
    name: '호즈키 유키',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '4',
    interestYn: false,
    line: '',
    name: '호즈키 유키',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '5',
    interestYn: false,
    line: '',
    name: '호즈키 유키',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
];

const recommendedProducts3Data = [
  {
    id: '1',
    interestYn: false,
    line: '',
    name: '화로S(R)',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '2',
    interestYn: false,
    line: '',
    name: '화로S(R)',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '3',
    interestYn: false,
    line: '',
    name: '화로S(R)',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '4',
    interestYn: false,
    line: '',
    name: '화로S(R)',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
  {
    id: '5',
    interestYn: false,
    line: '',
    name: '화로S(R)',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: [],
    regularPrice: '',
    discountRate: '',
    discountPrice: '198,000',
    type: '',
    count: '123',
  },
];

const SeolbongPostboxDetail = () => {
  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <BoardDetail data={data} />
        <RecommendedProducts data={recommendedProductsData} />
        <RecommendedProducts2 data={recommendedProducts2Data} />
        <RecommendedProducts3 data={recommendedProducts3Data} />
        <div className={styles['button-area']}>
          <Anchor size="large" block href="/">
            목록
          </Anchor>
        </div>
      </MainContainer>
    </Main>
  );
};

export default SeolbongPostboxDetail;
