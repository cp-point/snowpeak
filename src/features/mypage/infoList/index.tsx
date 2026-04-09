'use client';

import clsx from 'clsx';

import styles from './InfoList.module.scss';

import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export interface InfoItem {
  label: string;
  value: ReactNode;
}

export interface InfoListProps extends ComponentPropsWithoutRef<'ul'> {
  items: InfoItem[];
  columns?: string;
}

export const InfoList = ({
  className,
  items,
  columns = 'repeat(auto-fit, minmax(0, 1fr))',
  style,
  ...rest
}: InfoListProps) => {
  const classNames = clsx(styles.table, className);

  return (
    <ul
      className={classNames}
      style={{
        '--info-list-grid-template-columns': columns,
        ...style,
      }}
      {...rest}
    >
      {items.map((item, index) => (
        <li key={`item-${String(index)}`} className={styles.row}>
          <div className={styles.item}>
            <div className={styles.label}>{item.label}</div>
            <div className={styles.value}>{item.value}</div>
          </div>
        </li>
      ))}
    </ul>
  );
};
