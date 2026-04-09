'use client';

import { CampfieldContentHeader } from '@/app/(defaultLayout)/campfield/_components/campfieldContentHeader';
import { CampfieldContentHeaderLeft } from '@/app/(defaultLayout)/campfield/_components/campfieldContentHeader/CampfieldContentHeaderLeft.ui';
import { NoticeEventsBoard } from '@/app/(defaultLayout)/campfield/_components/noticeEventsBoard';
import { Pagination } from '@/components/pagination';
import { Heading } from '@/components/typography/heading';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './NoticeEvents.module.scss';

const data = [
  {
    id: '1',
    type: 'Campfield',
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2024.10.29',
    href: '#',
  },
  {
    id: '2',
    type: 'Campfield',
    title: '하남 스노우피크 카페 신메뉴 브런치 소개',
    date: '2024.10.29',
    href: '#',
  },
  {
    id: '3',
    type: 'Snow Peak GO',
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2024.10.29',
    href: '#',
  },
  {
    id: '4',
    type: 'Campfield',
    title:
      '공지사항 제목 공지사항 제목 스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2024.10.29',
    href: '#',
  },
  {
    id: '5',
    type: 'Snow Peak GO',
    title: '스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
    date: '2024.10.29',
    href: '#',
  },
];

export const NoticeEvents = () => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles['notice-events']}>
      <CampfieldContentHeader>
        <CampfieldContentHeaderLeft>
          <Heading size={3}>공지/이벤트</Heading>
        </CampfieldContentHeaderLeft>
      </CampfieldContentHeader>
      <NoticeEventsBoard items={data} />
      <Pagination
        pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
        currentPage={1}
        className={styles.pagination}
      />
    </div>
  );
};
