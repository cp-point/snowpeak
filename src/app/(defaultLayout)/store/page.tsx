'use client';

import { useState } from 'react';

import { StoreList } from '@/app/(defaultLayout)/store/_components/storeList';
import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { StoreLayout } from '@/features/store/storeLayout';
import { StoreLayoutContentArea } from '@/features/store/storeLayout/StoreLayoutContentArea.ui';
import { StoreLayoutSubTitle } from '@/features/store/storeLayout/StoreLayoutSubTitle.ui';
import { StoreLayoutTitle } from '@/features/store/storeLayout/StoreLayoutTitle.ui';
import { StoreLayoutTitleArea } from '@/features/store/storeLayout/StoreLayoutTitleArea.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { MoreButton } from '@/components/buttons/moreButton';
import { LongArrow, SearchIcon } from '@/components/icons';
import { SearchBox } from '@/components/inputs/searchBox';
import { ButtonScroller } from '@/components/scrollers/buttonScroller';
import { TabScroller } from '@/components/scrollers/tabScroller';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

import type { StoreListData } from '@/app/(defaultLayout)/store/_components/storeList';
import type { ButtonScrollerProps } from '@/components/scrollers/buttonScroller';
import type { TabScrollerProps } from '@/components/scrollers/tabScroller';

const tabScrollerData: TabScrollerProps['slides'] = [
  {
    id: 'all',
    label: '전체',
  },
  {
    id: 'direct',
    label: '직영점',
  },
  {
    id: 'instore',
    label: '인스토어',
  },
  {
    id: 'shopinshop',
    label: '샵인샵',
  },
  {
    id: 'entry',
    label: '엔트리샵',
  },
];

const locationData: ButtonScrollerProps['slides'] = [
  {
    id: 'all',
    label: '전체',
  },
  {
    id: 'gangwon',
    label: '강원',
  },
  {
    id: 'gyeonggi',
    label: '경기',
  },
  {
    id: 'gyeongnam',
    label: '경남',
  },
  {
    id: 'gwangju',
    label: '광주',
  },
  {
    id: 'daegu',
    label: '대구',
  },
  {
    id: 'daejeon',
    label: '대전',
  },
  {
    id: 'busan',
    label: '부산',
  },
  {
    id: 'seoul',
    label: '서울',
  },
  {
    id: 'ulsan',
    label: '울산',
  },
  {
    id: 'incheon',
    label: '인천',
  },
  {
    id: 'jeonnam',
    label: '전남',
  },
  {
    id: 'jeonbuk',
    label: '전북',
  },
  {
    id: 'jeju',
    label: '제주',
  },
  {
    id: 'chungnam',
    label: '충남',
  },
  {
    id: 'chungbuk',
    label: '충북',
  },
];

const storeListData: StoreListData[] = [
  {
    image: '/@dummy/img/store-1.jpg',
    name: 'HQ Lounge 목동점',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-2.jpg',
    name: '스노우피크 에버랜드 캠프필드 스토어',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-3.jpg',
    name: '스노우피크 카페앤다이닝',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-4.jpg',
    name: '스노우피크 카페앤다이닝',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-1.jpg',
    name: 'HQ Lounge 목동점',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-2.jpg',
    name: '스노우피크 에버랜드 캠프필드 스토어',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-3.jpg',
    name: '스노우피크 카페앤다이닝',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-4.jpg',
    name: '스노우피크 카페앤다이닝',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-1.jpg',
    name: 'HQ Lounge 목동점',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-2.jpg',
    name: '스노우피크 에버랜드 캠프필드 스토어',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-3.jpg',
    name: '스노우피크 카페앤다이닝',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
  {
    image: '/@dummy/img/store-4.jpg',
    name: '스노우피크 카페앤다이닝',
    service: ['Gear', 'Apparel'],
    href: '/store/123',
  },
];

const StorePage = () => {
  const isPc = useBreakpoint('pc');
  const [isOpenSearchBox, setIsOpenSearchBox] = useState(false);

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
            <Anchor
              href="/store/franchise"
              size="large"
              className={styles['franchise-pc']}
            >
              <span className={styles['franchise-pc-text']}>
                매장 개설 문의 <LongArrow />
              </span>
            </Anchor>
          </StoreLayoutTitleArea>
          <StoreLayoutContentArea>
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
                  <TabScroller slides={tabScrollerData} />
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
            <ButtonScroller slides={locationData} />
            <StoreList data={storeListData} />
            <div className={styles['more-button-box']}>
              <MoreButton color="black" className={styles['more-button']} />
            </div>
            <Anchor
              href="/store/franchise"
              size="large"
              className={styles['franchise-mo']}
            >
              <span className={styles['franchise-mo-text']}>
                매장 개설 문의 <LongArrow />
              </span>
            </Anchor>
          </StoreLayoutContentArea>
        </StoreLayout>
      </MainContainer>
    </Main>
  );
};

export default StorePage;
