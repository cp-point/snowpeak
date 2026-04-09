import { StoreDetailInfo } from '@/app/(defaultLayout)/store/[id]/_components/storeDetailInfo';
import { StoreProductList } from '@/app/(defaultLayout)/store/[id]/_components/storeProductList';
import { StoreStaffList } from '@/app/(defaultLayout)/store/[id]/_components/storeStaffList';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { StoreLayout } from '@/features/store/storeLayout';
import { StoreLayoutContentArea } from '@/features/store/storeLayout/StoreLayoutContentArea.ui';
import { StoreLayoutSubTitle } from '@/features/store/storeLayout/StoreLayoutSubTitle.ui';
import { StoreLayoutTitle } from '@/features/store/storeLayout/StoreLayoutTitle.ui';
import { StoreLayoutTitleArea } from '@/features/store/storeLayout/StoreLayoutTitleArea.ui';

import type { StoreProductListData } from '@/app/(defaultLayout)/store/[id]/_components/storeProductList';
import type { StoreStaffListData } from '@/app/(defaultLayout)/store/[id]/_components/storeStaffList';
import type { StoreDetailInfoData } from './_components/storeDetailInfo';

const storeDetailInfoData: StoreDetailInfoData = {
  isGear: true,
  isApparel: true,
  name: 'HQ Lounge 목동점',
  images: [
    { id: '1', src: '/@dummy/img/store-detail.jpg' },
    { id: '2', src: '/@dummy/img/store-detail.jpg' },
  ],
  content: `자연과 함께하는 삶, 그리고 인간성 회복 \n\n 우리 스노우피크는 감동할 수 있는 체험 가치를 제안합니다. \n 캠핑이라는 하나의 공통된 주제를 이야기하고자 합니다. \n\n 1F - 스노우피크 어패럴 쇼룸 \n 2F - 스노우피크 캠핑 기어 쇼룸 \n 3F - 레퍼런스 스페이스 및 컨설팅존 \n 4F - 유저서비스 (A/S 및 메인터넌스)`,
  address: '서울 양천구 목2동 507-17 (공항대로 602)',
  time: '10:30 ~ 19:30',
  phone: '02-6203-1254',

  sns: {
    facebook: 'https://www.facebook.com',
    instagram: 'https://www.instagram.com',
    youtube: 'https://www.youtube.com',
    blog: 'https://www.blog.com',
  },
};

const storeStaffListData: StoreStaffListData[] = [
  {
    name: '문준호 점장',
    imgSrc: '/@dummy/img/staff-1.jpg',
  },
  {
    name: '문준호 점장',
    imgSrc: '/@dummy/img/staff-2.jpg',
  },
  {
    name: '문준호 점장',
    imgSrc: '/@dummy/img/staff-3.jpg',
  },
  {
    name: '문준호 점장',
    imgSrc: '/@dummy/img/staff-4.jpg',
  },
  {
    name: '문준호 점장',
    imgSrc: '/@dummy/img/staff-1.jpg',
  },
  {
    name: '문준호 점장',
    imgSrc: '/@dummy/img/staff-2.jpg',
  },
  {
    name: '문준호 점장',
    imgSrc: '/@dummy/img/staff-3.jpg',
  },
  {
    name: '문준호 점장',
    imgSrc: '/@dummy/img/staff-4.jpg',
  },
];

const storeProductListData: StoreProductListData[] = [
  {
    id: '1',
    name: '랜드록 아이보리',
    imgSrc: '/@dummy/img/product.png',
  },
  {
    id: '2',
    name: '로우체어쇼트',
    imgSrc: '/@dummy/img/product-2.png',
  },
  {
    id: '3',
    name: '코칭그릴',
    imgSrc: '/@dummy/img/product-3.png',
  },
  {
    id: '4',
    name: '로우체어쇼트',
    imgSrc: '/@dummy/img/product.png',
  },
  {
    id: '5',
    name: '랜드록 아이보리',
    imgSrc: '/@dummy/img/product.png',
  },
  {
    id: '6',
    name: '로우체어쇼트',
    imgSrc: '/@dummy/img/product-2.png',
  },
  {
    id: '7',
    name: '코칭그릴',
    imgSrc: '/@dummy/img/product-3.png',
  },
  {
    id: '8',
    name: '로우체어쇼트',
    imgSrc: '/@dummy/img/product.png',
  },
  {
    id: '9',
    name: '랜드록 아이보리',
    imgSrc: '/@dummy/img/product.png',
  },
  {
    id: '10',
    name: '로우체어쇼트',
    imgSrc: '/@dummy/img/product-2.png',
  },
];

const StoreDetailPage = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb
          data={[
            { id: 'Home', label: 'Home', href: '/' },
            {
              id: 'store',
              label: '매장안내',
              href: '/store',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="140rem">
        <StoreLayout>
          <StoreLayoutTitleArea className="visible-pc">
            <StoreLayoutTitle>매장안내</StoreLayoutTitle>
            <StoreLayoutSubTitle>
              각 지역의 매장을
              <br />
              확인하실 수 있습니다.
            </StoreLayoutSubTitle>
          </StoreLayoutTitleArea>
          <StoreLayoutContentArea>
            <StoreDetailInfo data={storeDetailInfoData} />
            <StoreStaffList data={storeStaffListData} />
            <StoreProductList data={storeProductListData} />
          </StoreLayoutContentArea>
        </StoreLayout>
      </MainContainer>
    </Main>
  );
};

export default StoreDetailPage;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
