import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import { SnowpeakGoFilter } from './_components/snowpeakGoFilter';
import { SnowpeakGoList } from './_components/snowpeakGoList';
import { SnowpeakGoTitle } from './_components/snowpeakGoTitle';

const snowpeakGoListData = [
  {
    id: 1,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title:
      '가을 숲에서의 하루 오전권 가을 숲에서의 하루 오전권 가을 숲에서의 하루 오전권 가을 숲에서의 하루 오전권 가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 2,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 3,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 4,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 5,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 6,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 7,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 8,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 9,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 10,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 11,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 12,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 13,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 14,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 15,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
  {
    id: 16,
    image: '/@dummy/img/snowpeak-go-product.jpg',
    title: '가을 숲에서의 하루 오전권',
    type: '에버랜드 캠프필드',
    href: '#',
  },
];

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Campfield', label: 'Campfield', href: '#' },
  { id: 'Snow Peak GO ', label: 'Snow Peak GO ', href: '#' },
];

const snowpeakGoFilterData = [
  { id: '1', label: '전체' },
  { id: '2', label: '에버랜드 캠프필드' },
  { id: '3', label: '랜드스테이션 하남' },
];

const SnowpeakGo = () => {
  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>Snow Peak GO</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <SnowpeakGoTitle />
        <SnowpeakGoFilter data={snowpeakGoFilterData} />
        <SnowpeakGoList data={snowpeakGoListData} />
      </MainContainer>
    </Main>
  );
};

export default SnowpeakGo;
