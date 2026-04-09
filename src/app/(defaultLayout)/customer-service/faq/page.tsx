'use client';

import { useEffect, useState } from 'react';

import { FaqList } from '@/app/(defaultLayout)/customer-service/faq/_components/faqList';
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
    id: 'stove',
    label: '랜턴,스토브(연소기구)',
  },
  {
    id: 'utensils',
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
    id: 'cutlery',
    label: '커틀러리',
  },
  {
    id: 'kitchen',
    label: '키친',
  },
  {
    id: 'pointCard',
    label: '포인트카드',
  },
];

const faqData = [
  {
    id: '1',
    category: '포인트카드',
    question: '포인트소멸에 관한 안내',
    answer:
      '스노우피크코리아의 포인트소멸은 스노우피크 포인트 회원약관 제15조 <포인트소멸>에 의거하여 매년 1월 1일 00시에 소멸이 진행됩니다.제15조 <포인트소멸> 1월1일부터 12월31일까지 발생한 포인트는  차후년도 1월1일에 소멸한다.',
  },
  {
    id: '2',
    category: '포인트카드',
    question: '포인트카드등급하향조정에 관한 안내',
    answer:
      '스노우피크코리아의 포인트소멸은 스노우피크 포인트 회원약관 제15조 <포인트소멸>에 의거하여 매년 1월 1일 00시에 소멸이 진행됩니다.제15조 <포인트소멸> 1월1일부터 12월31일까지 발생한 포인트는  차후년도 1월1일에 소멸한다.',
  },
  {
    id: '3',
    category: '랜턴,스토브(연소기구)',
    question: '강염스토브 (GS-1000) 입고 지연 이유가 궁금합니다.',
    answer:
      '스노우피크코리아의 포인트소멸은 스노우피크 포인트 회원약관 제15조 <포인트소멸>에 의거하여 매년 1월 1일 00시에 소멸이 진행됩니다.제15조 <포인트소멸> 1월1일부터 12월31일까지 발생한 포인트는  차후년도 1월1일에 소멸한다.',
  },
  {
    id: '4',
    category: '테이블/체어',
    question: '로우체어 어깨 부분에 고무캡이 빠졌어요',
    answer:
      '스노우피크코리아의 포인트소멸은 스노우피크 포인트 회원약관 제15조 <포인트소멸>에 의거하여 매년 1월 1일 00시에 소멸이 진행됩니다.제15조 <포인트소멸> 1월1일부터 12월31일까지 발생한 포인트는  차후년도 1월1일에 소멸한다.',
  },
  {
    id: '5',
    category: '테이블/체어',
    question: '마이테이블(LV-034T) 스프링이 휘어졌습니다.',
    answer:
      '스노우피크코리아의 포인트소멸은 스노우피크 포인트 회원약관 제15조 <포인트소멸>에 의거하여 매년 1월 1일 00시에 소멸이 진행됩니다.제15조 <포인트소멸> 1월1일부터 12월31일까지 발생한 포인트는  차후년도 1월1일에 소멸한다.',
  },
];

const FaqPage = () => {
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
              id: 'faq',
              label: 'FAQ',
              href: '/customer-service/faq',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="140rem">
        <CustomerLayout>
          <CustomerLayoutTitleArea className="visible-pc">
            <CustomerLayoutTitle>FAQ</CustomerLayoutTitle>
            <CustomerLayoutSubTitle>
              문의사항이 있으신가요?
              <br />
              자주하는 질문입니다.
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
            <FaqList data={faqData} />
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

export default FaqPage;
