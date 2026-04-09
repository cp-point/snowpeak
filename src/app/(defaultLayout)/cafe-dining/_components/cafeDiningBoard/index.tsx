'use client';

import { CafeDiningTable } from '@/app/(defaultLayout)/cafe-dining/_components/cafeDiningTable';
import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { Pagination } from '@/components/pagination';
import { Heading } from '@/components/typography/heading';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CafeDiningBoard.module.scss';

const data = [
  {
    id: '1',
    type: 'Snow Peak Cafe',
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2025-01-01',
    href: '#',
  },
  {
    id: '2',
    type: 'Snow Peak Cafe&Dining',
    title:
      '공지사항 제목 공지사항 제목 스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2025-01-01',
    href: '#',
  },
  {
    id: '3',
    type: 'Snow Peak Cafe',
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2025-01-01',
    href: '#',
  },
  {
    id: '4',
    type: 'Snow Peak Cafe&Dining',
    title:
      '공지사항 제목 공지사항 제목 스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2025-01-01',
    href: '#',
  },
  {
    id: '5',
    type: 'Snow Peak Cafe',
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2025-01-01',
    href: '#',
  },
];

export const CafeDiningBoard = () => {
  const isPc = useBreakpoint('pc');

  return (
    <div>
      <ContentHeader className={styles['content-header']}>
        <ContentHeaderLeft>
          <Heading size={3}>공지/이벤트</Heading>
        </ContentHeaderLeft>
      </ContentHeader>
      <CafeDiningTable data={data} />
      <Pagination
        pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
        currentPage={1}
        className={styles.pagination}
      />
    </div>
  );
};
