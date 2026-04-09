'use client';

import { useEffect, useState } from 'react';

import { GuideList } from '@/app/(defaultLayout)/customer-service/guide/_components/guideList';
import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { CustomerLayout } from '@/features/customerService/customerLayout';
import { CustomerLayoutContentArea } from '@/features/customerService/customerLayout/CustomerLayoutContentArea.ui';
import { CustomerLayoutSubTitle } from '@/features/customerService/customerLayout/CustomerLayoutSubTitle.ui';
import { CustomerLayoutTitle } from '@/features/customerService/customerLayout/CustomerLayoutTitle.ui';
import { CustomerLayoutTitleArea } from '@/features/customerService/customerLayout/CustomerLayoutTitleArea.ui';
import { SearchIcon } from '@/components/icons';
import { SearchBox } from '@/components/inputs/searchBox';
import { Pagination } from '@/components/pagination';
import { TabScroller } from '@/components/scrollers/tabScroller';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

const tabs = [
  {
    id: 'all',
    label: '전체',
  },
  {
    id: 'tent',
    label: '텐트/타프',
  },
  {
    id: 'table',
    label: '테이블/체어',
  },
  {
    id: 'light',
    label: '랜턴,스토브(연소기구)',
  },
  {
    id: 'cooker',
    label: '쿠커',
  },
  {
    id: 'hammer',
    label: '망치(해머)',
  },
  {
    id: 'utensils',
    label: '식기류',
  },
  {
    id: 'bedding',
    label: '침낭',
  },
  {
    id: 'kitchen',
    label: '키친',
  },
];

const guideItems = [
  {
    id: '1',
    image: '/@dummy/img/product.png',
    tag: '제품 관리법',
    title: '심 테이프 자가수리 방법',
    href: '/customer-service/guide/123',
    date: '2018.07.31',
  },
  {
    id: '2',
    image: '/@dummy/img/product.png',
    tag: '자가 수리',
    title: '텐트 프레임 자가수리',
    href: '/customer-service/guide/123',
    date: '2018.07.31',
  },
  {
    id: '3',
    image: '/@dummy/img/product.png',
    tag: '제품 관리법',
    title: '심 테이프 자가수리 방법',
    href: '/customer-service/guide/123',
    date: '2018.07.31',
  },
  {
    id: '4',
    image: '/@dummy/img/product.png',
    tag: '제품 관리법',
    title: 'HQ Lounge 목동점',
    href: '/customer-service/guide/123',
    date: '2018.07.31',
  },
  {
    id: '5',
    image: '/@dummy/img/product.png',
    tag: '제품 관리법',
    title: '심 테이프 자가수리 방법',
    href: '/customer-service/guide/123',
    date: '2018.07.31',
  },
  {
    id: '6',
    image: '/@dummy/img/product.png',
    tag: '자가 수리',
    title: '텐트 프레임 자가수리',
    href: '/customer-service/guide/123',
    date: '2018.07.31',
  },
  {
    id: '7',
    image: '/@dummy/img/product.png',
    tag: '제품 관리법',
    title: '심 테이프 자가수리 방법',
    href: '/customer-service/guide/123',
    date: '2018.07.31',
  },
  {
    id: '8',
    image: '/@dummy/img/product.png',
    tag: '제품 관리법',
    title: 'HQ Lounge 목동점',
    href: '/customer-service/guide/123',
    date: '2018.07.31',
  },
];

const GuidePage = () => {
  const isPc = useBreakpoint('pc');
  const [isOpenSearchBox, setIsOpenSearchBox] = useState(false);

  useEffect(() => {
    if (isPc && isOpenSearchBox) {
      setIsOpenSearchBox(false);
    }
  }, [isOpenSearchBox, isPc]);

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
          <CustomerLayoutContentArea>
            <div className={styles['page-header']}>
              <div className={styles['page-header-right']}>
                <SearchBox
                  placeholder="검색어를 입력해 주세요."
                  style={{ width: '32rem' }}
                />
              </div>
            </div>
            {isOpenSearchBox && (
              <SearchBox
                variant="underline"
                placeholder="검색어를 입력해 주세요."
                className={styles['search-box']}
                onSearch={() => {
                  setIsOpenSearchBox(false);
                }}
              />
            )}
            {!isOpenSearchBox && (
              <ContentHeader className={styles['content-header']}>
                <ContentHeaderLeft className={styles['content-header-left']}>
                  <TabScroller slides={tabs} />
                </ContentHeaderLeft>
                {!isPc && (
                  <ContentHeaderRight
                    className={styles['content-header-right']}
                  >
                    <button
                      className={styles['search-icon-button']}
                      onClick={() => {
                        setIsOpenSearchBox(prev => !prev);
                      }}
                    >
                      <SearchIcon />
                    </button>
                  </ContentHeaderRight>
                )}
              </ContentHeader>
            )}
            <span className={styles.result}>
              총&nbsp;<strong>2</strong>건
            </span>
            <GuideList items={guideItems} />
            <Pagination
              pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
              currentPage={1}
              className={styles.pagination}
            />
          </CustomerLayoutContentArea>
        </CustomerLayout>
      </MainContainer>
    </Main>
  );
};

export default GuidePage;
