import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import { CafeDiningInfo } from './_components/cafeDiningInfo';
import { CafeDiningMenu } from './_components/cafeDiningMenu';
import { CafeDiningReserve } from './_components/cafeDiningReserve';

import type { CafeDiningInfoData } from './_components/cafeDiningInfo';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '/' },
  { id: 'Cafe&Dining', label: 'Cafe&Dining', href: '/cafe-dining' },
];

const cafeDiningInfoData: CafeDiningInfoData = {
  isCafe: true,
  isDining: true,
  name: 'Snow Peak Cafe&Dining',
  address: '경기 용인시 처인구 포곡읍 에버랜드로 388 B동',
  time: 'LUNCH 11:00 - 15:00 | DINNER 17:00 i 21:00 (Last order 19:00)',
  phone: '031-321-1452',
  content: `스노우피크 카페&다이닝은 지속가능한 식문화를 고민하는 스노우피크의 철학을 담아 자연의 한 입을 선사합니다. \n바쁜 일상에서 벗어나 계절을 오감으로 느낄 수 있는 탁 트인 공간에서 \n때마다 자연이 내어준 식재료를 사용한 요리와 음료를 경험해 보세요.`,
  images: [
    { id: '1', src: '/@dummy/img/cafe-dining.jpg' },
    { id: '2', src: '/@dummy/img/cafe-dining.jpg' },
  ],
  sns: {
    facebook: 'https://www.facebook.com',
    instagram: 'https://www.instagram.com',
    youtube: 'https://www.youtube.com',
    blog: 'https://www.blog.com',
  },
};

const CafeDiningDetail = () => {
  return (
    <Main>
      <CafeDiningReserve />
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumbData} />
        </TopArea>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>Cafe&Dining</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <CafeDiningInfo data={cafeDiningInfoData} />
        <CafeDiningMenu />
      </MainContainer>
    </Main>
  );
};

export default CafeDiningDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
