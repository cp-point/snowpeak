'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { NoticeLayout } from '@/features/noticeEvent/noticeLayout';
import { NoticeLayoutContentArea } from '@/features/noticeEvent/noticeLayout/NoticeLayoutContentArea.ui';
import { NoticeLayoutSubTitle } from '@/features/noticeEvent/noticeLayout/NoticeLayoutSubTitle.ui';
import { NoticeLayoutTitle } from '@/features/noticeEvent/noticeLayout/NoticeLayoutTitle.ui';
import { NoticeLayoutTitleArea } from '@/features/noticeEvent/noticeLayout/NoticeLayoutTitleArea.ui';
import { SearchIcon } from '@/components/icons';
import { SearchBox } from '@/components/inputs/searchBox';
import { Pagination } from '@/components/pagination';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';
import { Tabs } from '@/components/tabs';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';
import { NoticeBoardList } from './_components/noticeBoardList';

const noticeItems = [
  {
    id: '1',
    number: 1,
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 스토어 휴무 안내',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: true,
  },
  {
    id: '2',
    number: 2,
    title: '2024 추석 연휴에 따른 스노우피크 스토어 휴무 안내',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: true,
  },
  {
    id: '3',
    number: 3,
    title: '유저서비스 로우체어쇼트 시트교체 이벤트 안내',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: true,
  },
  {
    id: '4',
    number: 4,
    title:
      '교환용 동헤드(N-001R-1), 펙해머 ProC(N-001R) 상품의 자진회수에 대한 안내',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: false,
  },
  {
    id: '5',
    number: 5,
    title: '취급설명서 다운로드 페이지 오픈',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: false,
  },
  {
    id: '6',
    number: 6,
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 스토어 휴무 안내',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: false,
  },
  {
    id: '7',
    number: 7,
    title: '2024 추석 연휴에 따른 스노우피크 스토어 휴무 안내',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: false,
  },
  {
    id: '8',
    number: 8,
    title: '유저서비스 로우체어쇼트 시트교체 이벤트 안내',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: false,
  },
  {
    id: '9',
    number: 9,
    title:
      '교환용 동헤드(N-001R-1), 펙해머 ProC(N-001R) 상품의 자진회수에 대한 안내',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: false,
  },
  {
    id: '10',
    number: 10,
    title: '취급설명서 다운로드 페이지 오픈',
    date: '2024-10-29',
    href: '/notice/123',
    isNotice: false,
  },
];

const NoticePage = () => {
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
              id: 'noticeEvent',
              label: '공지&이벤트',
              href: '/',
            },
            {
              id: 'notice',
              label: '공지사항',
              href: '/',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="140rem">
        <NoticeLayout>
          <NoticeLayoutTitleArea className="visible-pc">
            <NoticeLayoutTitle>공지&이벤트</NoticeLayoutTitle>
            <NoticeLayoutSubTitle>
              스노우피크의
              <br />
              새로운 소식을 전합니다.
            </NoticeLayoutSubTitle>
          </NoticeLayoutTitleArea>
          <NoticeLayoutContentArea>
            <div className={styles['page-header']}>
              <div className={styles['page-header-right']}>
                <SearchBox
                  placeholder="검색어를 입력해 주세요."
                  style={{ width: '32rem' }}
                />
              </div>
            </div>
            <div className={styles['tabs-container']}>
              <Tabs defaultValue="notice">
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
                    <ContentHeaderLeft
                      className={styles['content-header-left']}
                    >
                      <TabsList>
                        <TabsTrigger
                          value="notice"
                          asChild
                          className={styles['tab-trigger']}
                        >
                          <Link href="/notice">공지사항</Link>
                        </TabsTrigger>
                        <TabsTrigger
                          value="events"
                          asChild
                          className={styles['tab-trigger']}
                        >
                          <Link href="/events">이벤트</Link>
                        </TabsTrigger>
                      </TabsList>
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
                <>
                  {noticeItems.length > 0 ? (
                    <NoticeBoardList items={noticeItems} />
                  ) : (
                    <>
                      <EmptyPlaceholder>
                        <EmptyPlaceholderWarningIcon />
                        <EmptyPlaceholderDescription>
                          등록된 게시물이 없습니다.
                        </EmptyPlaceholderDescription>
                      </EmptyPlaceholder>
                      {/* <EmptyPlaceholder>
                    <EmptyPlaceholderWarningIcon />
                    <EmptyPlaceholderDescription>
                      검색 결과가 없습니다.
                      <br />
                      입력한 내용을 다시 한번 확인해 주세요.
                    </EmptyPlaceholderDescription>
                  </EmptyPlaceholder> */}
                    </>
                  )}
                </>
              </Tabs>
            </div>
            <Pagination
              pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
              currentPage={1}
              className={styles.pagination}
            />
          </NoticeLayoutContentArea>
        </NoticeLayout>
      </MainContainer>
    </Main>
  );
};

export default NoticePage;
