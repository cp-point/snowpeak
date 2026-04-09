'use client';

import { useState } from 'react';
import clsx from 'clsx';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { SearchIcon } from '@/components/icons';
import { SearchBox } from '@/components/inputs/searchBox';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';
import { Tabs } from '@/components/tabs';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';
import { ButtonScroller } from './_components/buttonScroller';
import { PartnerBanner } from './_components/partnerBanner';
import { PartnerList } from './_components/partnerList';

const mainCategory = [
  { id: 'all', label: '전체' },
  { id: 'associate', label: '제휴' },
  { id: 'local', label: '지자체 인증' },
];

const subCategory = [
  { id: 'sub1', label: '전국' },
  { id: 'sub2', label: '서울' },
  { id: 'sub3', label: '경기/인천' },
  { id: 'sub4', label: '강원' },
  { id: 'sub5', label: '경상북도' },
  { id: 'sub6', label: '전라남도' },
];

const partners = [
  {
    id: '1',
    title: '피카푸 피크닉앤글램핑 서울YMCA 도봉산점',
    src: '/@dummy/img/partner-1-img.webp',
    desc: '이지캠핑 · 카라반 · 피크닉 · 펜션',
    location: '경기 의정부시',
    certification: false,
    href: '#',
  },
  {
    id: '2',
    title: '갈릴리 야영장',
    src: '/@dummy/img/partner-2-img.webp',
    desc: '캠핑 · 오토캠핑',
    location: '경기 평택시',
    certification: true,
    href: '#',
  },
  {
    id: '3',
    title: '노을진 캠핑장',
    src: '/@dummy/img/partner-3-img.webp',
    desc: '캠핑 · 오토캠핑 · 카라반',
    location: '인천 서구',
    certification: false,
    href: '#',
  },
  {
    id: '4',
    title: '도봉산숲속캠핑장',
    src: '/@dummy/img/partner-4-img.webp',
    desc: '캠핑 · 오토캠핑 · 카라반 · 글램핑',
    location: '경기 의정부시',
    certification: false,
    href: '#',
  },
  {
    id: '5',
    title: '장호비치캠핑장',
    src: '/@dummy/img/partner-5-img.webp',
    desc: '캠핑 · 오토캠핑 · 카라반',
    location: '강원 원주시',
    certification: false,
    href: '#',
  },
  {
    id: '6',
    title:
      '캠핑장명 캠핑장명 캠핑장명 캠핑장명 캠핑장명 캠핑장명 캠핑장명 캠핑장명 캠핑장명',
    src: '/@dummy/img/partner-6-img.webp',
    desc: '상세설명 상세설명 상세설명 상세설명 상세설명 상세설명 상세 상세설명 상세설명 상세설명 상세설명 상세설명 상세설명 상세',
    location: '경기 가평군',
    certification: false,
    href: '#',
  },
];

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Campfield', label: 'Campfield', href: '#' },
  { id: 'partners', label: '제휴 캠핑장', href: '#' },
];

const Partners = () => {
  const isPc = useBreakpoint('pc');
  const [isOpenSearchBox, setIsOpenSearchBox] = useState(false);

  // useEffect(() => {
  //   if (isPc && isOpenSearchBox) {
  //     setIsOpenSearchBox(false);
  //   }
  // }, [isOpenSearchBox, isPc]);

  // useEffect(() => {
  //   if (isPc) {
  //     if (!isOpenSearchBox) {
  //       setIsOpenSearchBox(true);
  //     }
  //   }
  // }, [isPc, isOpenSearchBox]);

  return (
    <Main className={styles['camps-wrap']}>
      <TopArea className={styles['top-area']}>
        <TopAreaBreadcrumb
          className={styles.breadcrumb}
          data={breadcrumbData}
        />
        <div className={styles.banner}></div>
      </TopArea>
      <MainContainer className={clsx(styles.container)}>
        <PageHeader style={{ marginTop: '0', marginBottom: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>제휴 캠핑장</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>

        {isPc && (
          <div className={styles['partner-search-box']}>
            <SearchBox
              placeholder="검색어를 입력해주세요."
              className={styles['search-box']}
              onSearch={() => {
                setIsOpenSearchBox(false);
              }}
            />
          </div>
        )}
        {!isPc && isOpenSearchBox && (
          <div className={styles['partner-search-box']}>
            <SearchBox
              placeholder="검색어를 입력해주세요."
              className={styles['search-box']}
              onSearch={() => {
                setIsOpenSearchBox(false);
              }}
            />
          </div>
        )}

        <div className={styles['partner-tabs']}>
          <Tabs defaultValue="all">
            <TabsList>
              {mainCategory.map(main => (
                <TabsTrigger
                  value={main.id}
                  key={main.id}
                  className={styles['tabs-item']}
                >
                  {main.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          {!isOpenSearchBox && (
            <button
              className={styles['search-icon-button']}
              onClick={() => {
                setIsOpenSearchBox(prev => !prev);
              }}
            >
              <SearchIcon />
            </button>
          )}
        </div>

        <ButtonScroller
          slides={subCategory}
          className={styles['sub-category']}
        />

        <div className={styles['partners-content-wrap']}>
          <EmptyPlaceholder className={styles['empty-camps-placeholder']}>
            <EmptyPlaceholderWarningIcon />
            <EmptyPlaceholderDescription>
              등록된 게시물이 없습니다.
            </EmptyPlaceholderDescription>
          </EmptyPlaceholder>

          <EmptyPlaceholder className={styles['empty-camps-placeholder']}>
            <EmptyPlaceholderWarningIcon />
            <EmptyPlaceholderDescription>
              검색 결과가 없습니다.
              <br />
              입력한 내용을 다시 한번 확인해 주세요.
            </EmptyPlaceholderDescription>
          </EmptyPlaceholder>

          <PartnerList partners={partners} />
          <PartnerBanner />
        </div>
      </MainContainer>
    </Main>
  );
};

export default Partners;
