import clsx from 'clsx';
import Link from 'next/link';

import { Tag } from '@/components/others/tag';

import styles from './NoticeBoardList.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';

interface NoticeBoardItem {
  id: string;
  title: string;
  date: string;
  href: Route;
  number: number;
  isNotice?: boolean;
}

interface NoticeBoardListProps extends ComponentPropsWithRef<'ul'> {
  items: NoticeBoardItem[];
  className?: string;
}

export const NoticeBoardList = ({ items, className }: NoticeBoardListProps) => {
  const classNames = clsx(styles['board-list'], className);

  return (
    <ul className={classNames}>
      {items.map(item => (
        <li key={item.id} className={styles.item}>
          <span className={styles.type}>
            {item.isNotice ? <Tag size="small">공지</Tag> : item.number}
          </span>
          <span className={styles.title}>
            <Link href={item.href} className={styles.link}>
              {item.title}
            </Link>
          </span>
          <span className={styles.date}>{item.date}</span>
        </li>
      ))}
    </ul>
  );
};
