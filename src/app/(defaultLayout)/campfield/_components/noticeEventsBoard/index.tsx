import clsx from 'clsx';
import Link from 'next/link';

import styles from './NoticeEventsBoard.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';

interface BoardItem {
  id: string;
  title: string;
  date: string;
  href: Route;
  type: string;
}

interface NoticeEventsBoardProps extends ComponentPropsWithRef<'ul'> {
  items: BoardItem[];
  className?: string;
}

export const NoticeEventsBoard = ({
  items,
  className,
}: NoticeEventsBoardProps) => {
  const classNames = clsx(styles['board-list'], className);

  return (
    <ul className={classNames}>
      {items.map(item => (
        <li key={item.id} className={styles.item}>
          <span className={styles.type}>
            {item.type}
            <span>{item.date}</span>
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
