'use client';

import Link from 'next/link';

import { RangeFilter } from '@/features/mypage/rangeFilter';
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
import { useBreakpoint } from '@/libs/mediaQuery';

import { ContentHead } from '../../../../features/mypage/contentLayout';
import { GuideList } from '../../../../features/mypage/guideList';
import { SidebarLayout } from '../../../../features/mypage/sidebarLayout';
import styles from './page.module.scss';
import { FieldEventList } from './_components/fieldEventList';

const fieldItems = [
  {
    id: 1,
    No: 1,
    eventTitle: '2024 Snow Peak Way Premium',
    period: '2024.11.20~2024.11.22',
    applyDate: '2024.10.27',
    status: '신청중',
    applyStatus: '당첨',
  },
  {
    id: 2,
    No: 2,
    eventTitle: '2024 스페셜 미팅',
    period: '2024.11.23',
    applyDate: '2024.10.27',
    status: '신청중',
    applyStatus: '신청중',
  },
  {
    id: 3,
    No: 3,
    eventTitle: '2024 스페셜 미팅',
    period: '2024.11.23',
    applyDate: '2024.10.27',
    status: '신청중',
  },
  {
    id: 4,
    No: 4,
    eventTitle: '2024 스페셜 미팅',
    period: '2024.11.23',
    applyDate: '2024.10.27',
    status: '신청중',
  },
];

const guideData = [
  {
    title: '필드 이벤트 신청 안내',
    items: [
      {
        content: (
          <>
            이벤트 당첨 취소 관련 문의는
            <Link href="/" className={styles['guide-link']}>
              1:1 문의
            </Link>
            를 이용해 주세요.
          </>
        ),
      },
    ],
  },
];

const OnlineOrderDetail = () => {
  const isPc = useBreakpoint('pc');

  return (
    <SidebarLayout showTabs={true}>
      <ContentHead className={styles.margin}>필드 이벤트 참여 내역</ContentHead>
      <RangeFilter />
      {fieldItems.length > 0 && (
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
            <TableList columns="10rem auto 20rem 20rem 10rem">
              <TableListHeader>
                <TableListRow>
                  <TableListCell>No</TableListCell>
                  <TableListCell>필드 이벤트명</TableListCell>
                  <TableListCell>기간</TableListCell>
                  <TableListCell>신청일</TableListCell>
                  <TableListCell>진행 상태</TableListCell>
                </TableListRow>
              </TableListHeader>
              <TableListBody>
                <TableListRow columns="auto" line={false}>
                  <TableListCell style={{ padding: '0' }}>
                    {fieldItems.length > 0 ? (
                      <FieldEventList data={fieldItems} />
                    ) : (
                      <EmptyPlaceholder>
                        <EmptyPlaceholderWarningIcon />
                        <EmptyPlaceholderDescription>
                          기간 내 참여 내역이 없습니다.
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
      <div style={{ marginTop: '4rem' }}>
        <Pagination
          pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
          currentPage={1}
        />
      </div>

      <div style={{ marginTop: '4rem' }}>
        <GuideList guideItems={guideData} />
      </div>
    </SidebarLayout>
  );
};

export default OnlineOrderDetail;
