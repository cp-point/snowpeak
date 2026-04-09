'use client';

import clsx from 'clsx';

import { useBreakpoint } from '@/libs/mediaQuery/useBreakpoint';

import styles from './ServiceInfoList.module.scss';

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';

export interface InfoListProps extends ComponentPropsWithoutRef<'ul'> {
  items: {
    label: ReactNode;
    value: ReactNode;
  }[];
  columns?: number;
  caption?: ReactNode;
  labelWidth?: string;
}

const chunkArray = <T,>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

export const ServiceInfoList = ({
  className,
  items,
  caption,
  columns = 3,
  labelWidth = '94px',
  style,
  ...rest
}: InfoListProps) => {
  const isPC = useBreakpoint('pc');
  const classNames = clsx(styles.table, className);

  const inlineStyle = {
    ...style,
    '--columns': columns,
    '--label-width': labelWidth,
  } as CSSProperties;

  if (items.length === 0) {
    return <ul className={classNames} style={inlineStyle} {...rest}></ul>;
  }

  if (isPC) {
    const rows = chunkArray(items, columns);
    return (
      <>
        <ul className={classNames} style={inlineStyle} {...rest}>
          {rows.map((row, rowIndex) => (
            <li key={`row-${String(rowIndex)}`} className={styles.row}>
              {row.map((item, itemIndex) => (
                <div
                  key={`item-${String(rowIndex)}-${String(itemIndex)}`}
                  className={styles.item}
                >
                  <div className={styles.label}>{item.label}</div>
                  <div className={styles.value}>{item.value}</div>
                </div>
              ))}
            </li>
          ))}
        </ul>
      </>
    );
  }

  return (
    <>
      <ul className={classNames} style={inlineStyle} {...rest}>
        {items.map((item, index) => (
          <li key={`item-${String(index)}`} className={styles.row}>
            <div className={styles.item}>
              <div className={styles.label}>{item.label}</div>
              <div className={styles.value}>{item.value}</div>
            </div>
          </li>
        ))}
      </ul>
      {caption && <span className={styles.caption}>{caption}</span>}
    </>
  );
};
