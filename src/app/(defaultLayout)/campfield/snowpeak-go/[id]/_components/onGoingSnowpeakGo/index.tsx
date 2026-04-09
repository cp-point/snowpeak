import { ProductScroller } from '@/app/(defaultLayout)/campfield/snowpeak-go/[id]/_components/productScroller';
import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { Heading } from '@/components/typography/heading';

import styles from './OnGoingSnowpeakGo.module.scss';

const productsData = [
  {
    id: '1',
    name: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
    imgSrc: '/@dummy/img/snowpeak-go-product.jpg',
  },
  {
    id: '2',
    name: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
    imgSrc: '/@dummy/img/snowpeak-go-product.jpg',
  },
  {
    id: '3',
    name: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
    imgSrc: '/@dummy/img/snowpeak-go-product.jpg',
  },
  {
    id: '4',
    name: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
    imgSrc: '/@dummy/img/snowpeak-go-product.jpg',
  },
  {
    id: '5',
    name: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
    imgSrc: '/@dummy/img/snowpeak-go-product.jpg',
  },
];

export const OnGoingSnowpeakGo = () => {
  return (
    <>
      <ContentHeader className={styles['content-header']}>
        <ContentHeaderLeft>
          <Heading as="h3" size={3}>
            진행중인 Snow Peak GO
          </Heading>
        </ContentHeaderLeft>
      </ContentHeader>
      <ProductScroller
        containerProps={{
          className: styles['product-scroller'],
        }}
        products={productsData}
      />
    </>
  );
};
