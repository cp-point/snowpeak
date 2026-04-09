import Link from 'next/link';

import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { Arrow } from '@/components/icons';

import styles from './GuideBoardList.module.scss';

import type { Route } from 'next';

export interface GuideBoardListData {
  prev?: {
    title: string;
    href: Route;
  };
  next?: {
    title: string;
    href: Route;
  };
  listHref: Route;
}

export const GuideBoardList = ({ data }: { data: GuideBoardListData }) => {
  return (
    <>
      <div className={styles['nav-area']}>
        {data.prev ? (
          <Link href={data.prev.href} className={styles['nav-row']}>
            <Arrow direction="up" />
            <span className={styles['nav-label']}>이전</span>
            <span className={styles['nav-title']}>{data.prev.title}</span>
          </Link>
        ) : (
          <div className={styles['nav-row']}>
            <Arrow direction="up" />
            <span className={styles['nav-label']}>이전</span>
            <span className={styles['nav-title']}>이전글이 없습니다.</span>
          </div>
        )}
        {data.next ? (
          <Link href={data.next.href} className={styles['nav-row']}>
            <Arrow direction="down" />
            <span className={styles['nav-label']}>다음</span>
            <span className={styles['nav-title']}>{data.next.title}</span>
          </Link>
        ) : (
          <div className={styles['nav-row']}>
            <Arrow direction="down" />
            <span className={styles['nav-label']}>다음</span>
            <span className={styles['nav-title']}>다음글이 없습니다.</span>
          </div>
        )}
      </div>
      <div className={styles['button-area']}>
        <Anchor
          size="large"
          block
          href={data.listHref}
          className={styles['list-button']}
        >
          목록
        </Anchor>
      </div>
    </>
  );
};
