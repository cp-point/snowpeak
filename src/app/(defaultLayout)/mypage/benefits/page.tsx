'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import { ContentHead } from '@/features/mypage/contentLayout';
import { GuideList } from '@/features/mypage/guideList/GuideList.ui';
import { RangeFilter } from '@/features/mypage/rangeFilter';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { LinkArrow, QestionCircleIcon } from '@/components/icons';
import { Pagination } from '@/components/pagination';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';
import { Tabs } from '@/components/tabs';
import { TabsContent } from '@/components/tabs/TabsContent.ui';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { TooltipTitle } from '@/components/tooltip/TooltipTitle.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';
import { CouponList } from './_components/couponList';
import { PointList } from './_components/pointList';
import UserInfoArea from './_components/userInfoArea';

const boxInfoLight = {
  theme: 'light' as const,
  barcode: '123456789',
  sppt: '25,000,000',
};

const guideData = [
  {
    title: '포인트 이용 안내',
    items: [
      {
        content: (
          <>
            포인트 가맹점에서 상품의 구입이나 체험서비스를 이용시 모바일로
            제공되는 회원카드를 제시하면 포인트가 적립됩니다.
          </>
        ),
      },
      {
        content: (
          <>
            온라인 홈페이지에서는 로그인 후 구입하시면 자동으로 포인트가
            적립됩니다.
          </>
        ),
      },
      {
        content: <>회원카드는 모바일 또는 홈페이지에서 확인하실 수 있습니다.</>,
      },
      {
        content: (
          <>
            적립된 스노우피크 포인트(SPpt)는 직영점 또는 스노우피크 홈페이지에서
            상품 구입시 1 포인트(SPpt) = 1원으로 사용할 수 있습니다.
            <br /> (1,000원 이상 1,000원 단위로 사용 가능합니다)
          </>
        ),
      },
    ],
  },
];
const guideDataCoupon = [
  {
    title: '쿠폰 이용 안내',
    items: [
      {
        content: <>쿠폰 사용 기한 경과 시 자동 소멸됩니다.</>,
      },
    ],
  },
];
const tableItems = [
  {
    id: 1,
    col1: '2024.04.08',
    col2: '이벤트',
    col3: '더블 포인트 적립',
    col4: 'Regular',
    col5: '1000',
    col6: '0',
    col7: 'SP 온라인',
  },
  {
    id: 2,
    col1: '2024.04.08',
    col2: '이벤트',
    col3: '더블 포인트 적립',
    col4: 'Regular',
    col5: '1000',
    col6: '0',
    col7: 'SP 온라인',
  },
  {
    id: 3,
    col1: '2024.04.08',
    col2: '이벤트',
    col3: '더블 포인트 적립',
    col4: 'Regular',
    col5: '1000',
    col6: '0',
    col7: 'SP 온라인',
  },
  {
    id: 4,
    col1: '2024.04.08',
    col2: '이벤트',
    col3: '더블 포인트 적립',
    col4: 'Regular',
    col5: '1000',
    col6: '0',
    col7: 'SP 온라인',
  },
];

const couponItems = [
  {
    id: 1,
    col1: '생일 쿠폰',
    col2: '2000원 할인',
    col3: '최대 10만원 할인',
    col4: (
      <>
        ~2025.03.31 23:59<p className={styles.red}>(D-100)</p>
      </>
    ),
    col5: '전상품',
  },
  {
    id: 2,
    col1: '생일 쿠폰',
    col2: '2000원 할인',
    col3: '최대 10만원 할인',
    col4: (
      <>
        ~2025.03.31 23:59<p className={styles.red}>(D-100)</p>
      </>
    ),
    col5: 'tooltip',
  },
  {
    id: 3,
    col1: '생일 쿠폰',
    col2: '2000원 할인',
    col3: '최대 10만원 할인',
    col4: (
      <>
        ~2025.03.31 23:59<p className={styles.red}>(D-100)</p>
      </>
    ),
    col5: '적용상품',
  },
  {
    id: 4,
    col1: '생일 쿠폰',
    col2: '2000원 할인',
    col3: '최대 10만원 할인',
    col4: (
      <>
        ~2025.03.31 23:59<p className={styles.red}>(D-100)</p>
      </>
    ),
    col5: '전상품',
  },
];
const Benefits = () => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();
  const isPc = useBreakpoint('pc');
  const boxInfoDarkSPpt = {
    theme: 'dark' as const,
    list: [
      { title: 'SPpt', description: '999,999' },
      { title: '누적 SPpt', description: '999,999' },
      { title: '누적 사용 SPpt', description: '999,999' },
      {
        title: (
          <>
            <span style={{ marginRight: '0.3rem' }}>소멸 예정일</span>
            <button
              type="button"
              {...triggerProps}
              style={{ verticalAlign: 'middle' }}
            >
              <QestionCircleIcon className={styles['question-icon']} />
            </button>
            {isOpen && (
              <Tooltip
                {...tooltipProps}
                style={{
                  maxWidth: '20rem',
                  ...tooltipProps.style,
                }}
              >
                <TooltipTitle>소멸 예정일 안내</TooltipTitle>
                <TooltipDescription>
                  최종 적립일로부터 365일차까지 1SPpt 이상 재구매 내역이 없는
                  경우, 소멸 예정일 00시 기준으로 SPpt가 자동 소멸됩니다.
                </TooltipDescription>
              </Tooltip>
            )}
          </>
        ),
        description: '2025.08.1',
      },
    ],
  };

  const [selectedTab, setSelectedTab] = useState('tab1');

  return (
    <SidebarLayout showTabs>
      <ContentHead className={styles['content-head']}>나의 혜택</ContentHead>
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">회원 등급/포인트</TabsTrigger>
          <TabsTrigger value="tab2">쿠폰 내역</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">
          <div className={styles['content-wrap']}>
            <div style={{ marginTop: '4rem' }}>
              <UserInfoArea boxInfo={[boxInfoLight]} memberInfo={true} />
              <div className={styles['point-area']}>
                <div className={styles['point-head']}>
                  <h3 className={styles['point-title']}>SPpt 이용 내역</h3>
                  <Link href="/" className={styles['point-more']}>
                    포인트 상품 보기
                  </Link>
                  <LinkArrow />
                </div>
                <UserInfoArea boxInfo={[boxInfoDarkSPpt]} memberInfo={false} />
              </div>
            </div>
            <div style={{ marginTop: '4rem' }}>
              <Tabs
                defaultValue="tab1"
                value={selectedTab}
                onValueChange={setSelectedTab}
              >
                <TabsList className={styles['tab-list']}>
                  <TabsTrigger className={styles['tab-trigger']} value="tab1">
                    SPpt 내역
                  </TabsTrigger>
                  <TabsTrigger className={styles['tab-trigger']} value="tab2">
                    LVpt 내역
                  </TabsTrigger>
                </TabsList>
                <RangeFilter />
                <div className={styles['table-wrapper']}>
                  <div className={styles.row}>
                    <TableList columns="5rem 10rem 10rem auto 10rem 10rem 10rem 10rem">
                      <TableListHeader>
                        <TableListRow>
                          <TableListCell>No</TableListCell>
                          <TableListCell>일자</TableListCell>
                          <TableListCell>유형</TableListCell>
                          <TableListCell>내역</TableListCell>
                          <TableListCell>등급</TableListCell>
                          <TableListCell>
                            {selectedTab === 'tab1' ? '적립 SPpt' : '적립 LVpt'}
                          </TableListCell>
                          <TableListCell>
                            {selectedTab === 'tab1' ? '사용 SPpt' : '차감 LVpt'}
                          </TableListCell>
                          <TableListCell>가맹점명</TableListCell>
                        </TableListRow>
                      </TableListHeader>
                      <TableListBody>
                        <TableListRow columns="auto" line={false}>
                          <TableListCell style={{ padding: '0' }}>
                            {tableItems.length > 0 ? (
                              <PointList data={tableItems} />
                            ) : (
                              <EmptyPlaceholder>
                                <EmptyPlaceholderWarningIcon />
                                <EmptyPlaceholderDescription>
                                  기간 내 이용 내역이 없습니다.
                                </EmptyPlaceholderDescription>
                              </EmptyPlaceholder>
                            )}
                          </TableListCell>
                        </TableListRow>
                      </TableListBody>
                    </TableList>
                  </div>
                </div>
                <div style={{ marginTop: '4rem' }}>
                  <Pagination
                    pages={
                      isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]
                    }
                    currentPage={1}
                  />
                </div>
                <GuideList guideItems={guideData} />
              </Tabs>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="tab2">
          <div className={styles['table-wrapper']}>
            <div className={styles['table-header']}>
              <div className={styles.left}>
                총 <em style={{ verticalAlign: 'baseline' }}>17</em>개
              </div>
            </div>
            <div className={styles.row}>
              <TableList columns="20rem 20rem 20rem 20rem 20rem">
                <TableListHeader>
                  <TableListRow>
                    <TableListCell>쿠폰명</TableListCell>
                    <TableListCell>혜택</TableListCell>
                    <TableListCell>사용 조건</TableListCell>
                    <TableListCell>사용 기한</TableListCell>
                    <TableListCell>적용 상품</TableListCell>
                  </TableListRow>
                </TableListHeader>
                <TableListBody>
                  <TableListRow columns="auto" line={false}>
                    <TableListCell style={{ padding: '0' }}>
                      {couponItems.length > 0 ? (
                        <CouponList data={couponItems} />
                      ) : (
                        <EmptyPlaceholder>
                          <EmptyPlaceholderWarningIcon />
                          <EmptyPlaceholderDescription>
                            발급된 쿠폰이 없습니다.
                          </EmptyPlaceholderDescription>
                        </EmptyPlaceholder>
                      )}
                    </TableListCell>
                  </TableListRow>
                </TableListBody>
              </TableList>
            </div>
          </div>
          <Pagination
            pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
            currentPage={1}
            className={styles['pagination-margin']}
          />
          <GuideList guideItems={guideDataCoupon} />
        </TabsContent>
      </Tabs>
    </SidebarLayout>
  );
};

export default Benefits;
