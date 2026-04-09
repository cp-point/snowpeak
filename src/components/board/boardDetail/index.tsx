import clsx from 'clsx';
import Link from 'next/link';

import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { Arrow } from '@/components/icons';
import { Tag } from '@/components/others/tag';

import styles from './BoardDetail.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';

interface BoardDetailNavItem {
  title: string;
  href?: Route;
}

export interface BoardDetailData {
  title: string;
  date: string;
  isNotice?: boolean;
  listHref: Route;
  editorContent: TrustedHTML | string;
  prev?: BoardDetailNavItem;
  next?: BoardDetailNavItem;
}

interface BoardDetailProps extends ComponentPropsWithRef<'div'> {
  data: BoardDetailData;
}

export const BoardDetail = ({ data, className, ...rest }: BoardDetailProps) => {
  const classNames = clsx(styles['board-detail'], className);

  return (
    <div className={classNames} {...rest}>
      <div className={styles.header}>
        {data.isNotice && (
          <div className={styles['header-top']}>
            <Tag size="small">공지</Tag>
          </div>
        )}
        <h2 className={styles.title}>{data.title}</h2>
        <div className={styles.date}>{data.date}</div>
      </div>
      <div
        className={styles['content-area']}
        dangerouslySetInnerHTML={{ __html: data.editorContent }}
      />
      <div className={styles['nav-area']}>
        {data.prev ? (
          <Link href={data.prev.href ?? ''} className={styles['nav-row']}>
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
          <Link href={data.next.href ?? ''} className={styles['nav-row']}>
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
    </div>
  );
};
