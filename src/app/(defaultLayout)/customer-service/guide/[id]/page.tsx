import { GuideBoardList } from '@/app/(defaultLayout)/customer-service/guide/[id]/_components/guideBoardList';
import { GuideRecommendedList } from '@/app/(defaultLayout)/customer-service/guide/[id]/_components/guideRecommendedList';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { CustomerLayout } from '@/features/customerService/customerLayout';
import { CustomerLayoutContentArea } from '@/features/customerService/customerLayout/CustomerLayoutContentArea.ui';
import { CustomerLayoutSubTitle } from '@/features/customerService/customerLayout/CustomerLayoutSubTitle.ui';
import { CustomerLayoutTitle } from '@/features/customerService/customerLayout/CustomerLayoutTitle.ui';
import { CustomerLayoutTitleArea } from '@/features/customerService/customerLayout/CustomerLayoutTitleArea.ui';

import styles from './page.module.scss';
import { GuideBoardDetail } from './_components/guideBoardDetail';

const guideBoardListData = {
  prev: {
    title: '심 테이프 자가수리 방법',
    href: '/customer-service/guide/123',
  },
  listHref: '/customer-service/guide',
};

const relatedProductData = [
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
    href: 'products/123',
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

const boardDetailData = {
  title: '스노우피크 카엔냄비 (CS-160) 시즈닝 및 관리법',
  date: '2025.06.25',
  videoSrc: 'https://www.youtube.com/embed/Y0u5_81INxQ?si=BV4Zdm7BI9H2Z1j_',
  fileList: [
    {
      id: '1',
      name: '현재포인트캡처1.png',
      downloadUrl: '#',
    },
    {
      id: '2',
      name: '현재포인트캡처1.png',
      downloadUrl: '#',
    },
    {
      id: '3',
      name: '현재포인트캡처1.png',
      downloadUrl: '#',
    },
  ],
};

const GuideDetailPage = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb
          data={[
            { id: 'Home', label: 'Home', href: '/' },
            {
              id: 'userService',
              label: '유저 서비스',
              href: '/customer-service',
            },
            {
              id: 'guide',
              label: '제품 사용법 안내',
              href: '/customer-service/guide',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="140rem">
        <CustomerLayout>
          <CustomerLayoutTitleArea className="visible-pc">
            <CustomerLayoutTitle>
              제품 사용법
              <br /> 안내
            </CustomerLayoutTitle>
            <CustomerLayoutSubTitle>
              궁금하신 제품의
              <br />
              사용법을 확인해 보세요.
            </CustomerLayoutSubTitle>
          </CustomerLayoutTitleArea>
          <CustomerLayoutContentArea className={styles.container}>
            <GuideBoardDetail data={boardDetailData} />
            <GuideRecommendedList data={relatedProductData} />
            <GuideBoardList data={guideBoardListData} />
          </CustomerLayoutContentArea>
        </CustomerLayout>
      </MainContainer>
    </Main>
  );
};

export default GuideDetailPage;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
