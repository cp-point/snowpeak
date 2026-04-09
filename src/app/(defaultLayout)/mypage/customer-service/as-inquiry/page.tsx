'use client';

import { BoardBottom } from '@/features/mypage/BoardBottom';
import { ContentHead } from '@/features/mypage/contentLayout';
import { GuideList } from '@/features/mypage/guideList';
import { RangeFilter } from '@/features/mypage/rangeFilter';
import { ServiceList } from '@/features/mypage/serviceList';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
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
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

const serviceItems = [
  {
    id: 1,
    col1: 'AS2024122038382',
    col2: '65th 트레일트리퍼 Pro.1 아이보리',
    desc: 'SD-651-IV',
    col3: '2024.10.27',
    col4: '접수신청중',
    href: '/',
  },
  {
    id: 2,
    col1: 'AS2024122038382',
    col2: '도크돔 Pro.6 아이보리',
    desc: 'SD-651-IV',
    col3: '2024.10.27',
    col4: '접수확인',
    href: '/',
  },
  {
    id: 3,
    col1: 'AS2024122038382',
    col2: '도크돔 Pro.6 아이보리',
    desc: 'SD-651-IV',
    col3: '2024.10.27',
    col4: '접수확인',
    href: '/',
  },
  {
    id: 4,
    col1: 'AS2024122038382',
    col2: '도크돔 Pro.6 아이보리',
    desc: 'SD-651-IV',
    col3: '2024.10.27',
    col4: '접수확인',
    href: '/',
  },
];

const inquiryItems = [
  {
    id: 1,
    col1: '포인트 조회',
    col2: '포인트 관련해서 문의글 남깁니다.',
    col3: '2024.10.27',
    col4: '답변대기중',
    href: '/',
  },
  {
    id: 2,
    col1: '현금영수증 요청',
    col2: '현금영수증 발행 문의드려요.',
    col3: '2024.10.27',
    col4: '답변대기중',
    href: '/',
  },
  {
    id: 3,
    col1: '기타',
    col2: '노벨티 미신청자 수령 요청 건',
    col3: '2024.10.27',
    col4: '답변완료',
    href: '/',
  },
  {
    id: 4,
    col1: '등급 관련 문의',
    col2: '노벨티 미신청자 수령 요청 건',
    col3: '2024.10.27',
    col4: '답변완료',
    href: '/',
  },
];

const guideData = [
  {
    title: 'AS 접수 안내',
    items: [
      {
        content: (
          <>
            현재 A/S 접수건 증가에 따른 불가피한 상황으로 인해 처리가 지연되고
            있습니다. 이 점 참고하시어 시간적 여유를 두고 A/S 접수
            부탁드리겠습니다.
          </>
        ),
      },
      {
        content: (
          <>
            제품 발송 시 분실의 우려로 반드시 접수자 명으로 제품 발송
            부탁드리며, 미 접수건은 반송 처리됩니다.
          </>
        ),
      },
      {
        content: (
          <>
            고객님들의 접수건 및 입고품 관리를 위해 제품 입고 요청 후
            2주(14일)이내 입고가 되지 않으면 접수건은 종결 처리 됩니다.
          </>
        ),
      },
      {
        content: (
          <>
            A/S 택배를 보내주실 때 택배비는 선불입니다. (※ 착불로 보낼 시
            반송처리 될 수 있습니다.)
          </>
        ),
      },
      {
        content: (
          <>
            랜턴류 A/S 관련안내 : 글로브와 맨들을 반드시 제거 후 발송해주세요.
          </>
        ),
      },
      {
        content: <>전화 문의 : 10:00 ~ 17:00(주말 공휴일은 휴무입니다.)</>,
      },
      {
        content: (
          <>
            저희 유저서비스에서는 서비스 만족도 및 다양한 의견을 수렴하기 위해
            설문조사를 실시하고 있습니다.
          </>
        ),
      },
      {
        content: (
          <>
            <span style={{ fontWeight: '400' }}>
              ※ 설문 조사 참여 시, 스노우피크 포인트(SPpt) 500p 증정
            </span>
          </>
        ),
        showDash: false,
      },
    ],
  },
];

const InquiryList = () => {
  const isPc = useBreakpoint('pc');

  return (
    <SidebarLayout showTabs={true}>
      <ContentHead className={styles.margin}>유저 서비스</ContentHead>
      <Tabs defaultValue="as">
        <TabsList>
          <TabsTrigger value="as">AS 현황</TabsTrigger>
          <TabsTrigger value="inquiry">1:1 문의 내역</TabsTrigger>
        </TabsList>
        <TabsContent value="as">
          <RangeFilter />
          {serviceItems.length > 0 && (
            <div style={{ marginTop: '6rem' }}>
              <div className={styles['table-wrapper']}>
                <div className={styles['table-header']}>
                  <div className={styles.right}>
                    <Select defaultValue="status1" size="small">
                      <SelectOption value="status1">전체</SelectOption>
                      <SelectOption value="status2">취소완료</SelectOption>
                      <SelectOption value="status3">배송중</SelectOption>
                    </Select>
                  </div>
                </div>
                <TableList columns="10rem 20rem auto 20rem 10rem">
                  <TableListHeader>
                    <TableListRow>
                      <TableListCell>No</TableListCell>
                      <TableListCell>접수 번호</TableListCell>
                      <TableListCell>제품명</TableListCell>
                      <TableListCell>등록일</TableListCell>
                      <TableListCell>접수 상태</TableListCell>
                    </TableListRow>
                  </TableListHeader>
                  <TableListBody>
                    <TableListRow columns="auto" line={false}>
                      <TableListCell style={{ padding: '0' }}>
                        {serviceItems.length > 0 ? (
                          <ServiceList data={serviceItems} />
                        ) : (
                          <EmptyPlaceholder>
                            <EmptyPlaceholderWarningIcon />
                            <EmptyPlaceholderDescription>
                              기간 내 접수 내역이 없습니다.
                            </EmptyPlaceholderDescription>
                          </EmptyPlaceholder>
                        )}
                      </TableListCell>
                    </TableListRow>
                  </TableListBody>
                </TableList>
              </div>
            </div>
          )}
          <BoardBottom>
            <Anchor href="#" size="xsmall" style={{ width: '16rem' }}>
              접수하기
            </Anchor>
          </BoardBottom>

          <div style={{ marginTop: '4rem' }}>
            <Pagination
              currentPage={1}
              pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
            />
          </div>

          <div style={{ marginTop: '4rem' }}>
            <GuideList guideItems={guideData} />
          </div>
        </TabsContent>
        <TabsContent value="inquiry">
          <RangeFilter />
          {inquiryItems.length > 0 && (
            <div style={{ marginTop: '6rem' }}>
              <div className={styles['table-wrapper']}>
                <div className={styles['table-header']}>
                  <div className={styles.right}>
                    <Select defaultValue="status1" size="small">
                      <SelectOption value="status1">전체</SelectOption>
                      <SelectOption value="status2">취소완료</SelectOption>
                      <SelectOption value="status3">배송중</SelectOption>
                    </Select>
                  </div>
                </div>
                <TableList columns="10rem 20rem auto 20rem 10rem">
                  <TableListHeader>
                    <TableListRow>
                      <TableListCell>No</TableListCell>
                      <TableListCell>문의 유형</TableListCell>
                      <TableListCell>제목</TableListCell>
                      <TableListCell>등록일</TableListCell>
                      <TableListCell>접수 상태</TableListCell>
                    </TableListRow>
                  </TableListHeader>
                  <TableListBody>
                    <TableListRow columns="auto" line={false}>
                      <TableListCell style={{ padding: '0' }}>
                        {inquiryItems.length > 0 ? (
                          <ServiceList data={inquiryItems} />
                        ) : (
                          <EmptyPlaceholder>
                            <EmptyPlaceholderWarningIcon />
                            <EmptyPlaceholderDescription>
                              기간 내 문의 내역이 없습니다.
                            </EmptyPlaceholderDescription>
                          </EmptyPlaceholder>
                        )}
                      </TableListCell>
                    </TableListRow>
                  </TableListBody>
                </TableList>
              </div>
            </div>
          )}
          <BoardBottom>
            <Anchor href="#" size="xsmall" style={{ width: '16rem' }}>
              문의하기
            </Anchor>
          </BoardBottom>

          <div style={{ marginTop: '4rem' }}>
            <Pagination
              currentPage={1}
              pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
            />
          </div>
        </TabsContent>
      </Tabs>
    </SidebarLayout>
  );
};

export default InquiryList;
