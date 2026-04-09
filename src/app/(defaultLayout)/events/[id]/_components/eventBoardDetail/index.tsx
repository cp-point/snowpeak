import clsx from 'clsx';
import Link from 'next/link';

import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { Arrow } from '@/components/icons';

import { EventApplyDialog } from '../eventApplyDialog/EventApplyDialog.ui';
import styles from './EventBoardDetail.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';

interface EventBoardDetailNavItem {
  title: string;
  href?: Route;
}

export interface EventBoardDetailData {
  title: string;
  date: string;
  listHref: Route;
  editorContent: TrustedHTML | string;
  prev?: EventBoardDetailNavItem;
  next?: EventBoardDetailNavItem;
}

interface EventBoardDetailProps extends ComponentPropsWithRef<'div'> {
  data: EventBoardDetailData;
}

export const EventBoardDetail = ({
  data,
  className,
  ...rest
}: EventBoardDetailProps) => {
  const classNames = clsx(
    styles['board-detail'],
    'board-editor-content',
    className,
  );

  return (
    <div className={classNames} {...rest}>
      <div className={styles.header}>
        <h2 className={styles.title}>{data.title}</h2>
        <div className={styles.date}>{data.date}</div>
      </div>
      <div
        style={{ backgroundColor: '#eee' }}
        className={styles['content-area']}
        dangerouslySetInnerHTML={{ __html: data.editorContent }}
      />
      {/* 이벤트 접수 버튼 */}
      <EventApplyDialog />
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
