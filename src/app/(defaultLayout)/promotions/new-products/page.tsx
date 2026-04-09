import { BoardDetail } from '@/app/(defaultLayout)/promotions/[id]/_components/boardDetail';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';

import { RecommendedProducts } from './_components/recommendedProducts';
import styles from './page.module.scss';

import type { BoardDetailData } from '@/app/(defaultLayout)/promotions/[id]/_components/boardDetail';

const data: BoardDetailData = {
  title: 'NEW PRODUCTS 2025',
  subTitle: '스노우피크의 2025 새로운 제품을 만나보세요.',
  date: '2024.01.01 00:00 ~ 2024.12.31 23:59',
  type: 'gear',
  editorContent: `
    <div class="img">
      <img src="/img/promotions/new-products-1-pc.png" alt="NEW PRODUCTS" class="crop-1400-img"/>
    </div>
    <div class="img">
      <img src="/img/promotions/new-products-2-pc.png" alt="Merak Pro." class="crop-1400-img"/>
    </div>
    <div class="img">
      <img src="/img/promotions/new-products-3-pc.png" alt="Merak Pro. Fly Cover TC" class="crop-1400-img"/>
    </div>
    <div class="products-swiper swiper">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="/img/promotions/new-products-slide-1.png" alt="비주얼 이미지" />
        </div>
        <div class="swiper-slide">
          <img src="/img/promotions/new-products-slide-2.png" alt="비주얼 이미지" />
        </div>
        <div class="swiper-slide">
          <img src="/img/promotions/new-products-slide-3.png" alt="비주얼 이미지" />
        </div>
        <div class="swiper-slide">
          <img src="/img/promotions/new-products-slide-4.png" alt="비주얼 이미지" />
        </div>
        <div class="swiper-slide">
          <img src="/img/promotions/new-products-slide-5.png" alt="비주얼 이미지" />
        </div>
        <div class="swiper-slide">
          <img src="/img/promotions/new-products-slide-6.png" alt="비주얼 이미지" />
        </div>
        <div class="swiper-slide">
          <img src="/img/promotions/new-products-slide-7.png" alt="비주얼 이미지" />
        </div>
      </div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>
    <div class="img">
      <img src="/img/promotions/new-products-4-pc.png" alt="Living Shell Long Pro." class="crop-1400-img"/>
    </div>
    <div class="img">
      <a href="#" target="_blank">
        <img src="/img/promotions/new-products-5-pc.png" alt="SETUP" class="crop-1400-img"/>
      </a>
    </div>
    <div class="img">
      <img src="/img/promotions/new-products-6-pc.png" alt="SPEC" class="crop-1400-img"/>
    </div>
  `,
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
    name: '메락 Pro.',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: ['#000', 'red', 'blue'],
    regularPrice: '',
    discountRate: '',
    discountPrice: '2,890,000',
    type: '',
    count: '123',
  },
  {
    id: '2',
    interestYn: false,
    line: '',
    name: '메락 Pro.',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: ['#000', 'red', 'blue'],
    regularPrice: '',
    discountRate: '',
    discountPrice: '2,890,000',
    type: '',
    count: '123',
  },
  {
    id: '3',
    interestYn: false,
    line: '',
    name: '메락 Pro.',
    href: '#',
    imgSrc: '/@dummy/img/product.png',
    recommendation: '',
    flags: [],
    colors: ['#000', 'red', 'blue'],
    regularPrice: '',
    discountRate: '',
    discountPrice: '2,890,000',
    type: '',
    count: '123',
  },
];

const NewProductsDetail = () => {
  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <BoardDetail data={data} />
        <RecommendedProducts data={recommendedProductsData} />
        <div className={styles['button-area']}>
          <Anchor size="large" block href="/">
            목록
          </Anchor>
        </div>
      </MainContainer>
    </Main>
  );
};

export default NewProductsDetail;
