'use client';

import clsx from 'clsx';

import styles from './CustomerServiceInfoList.module.scss';

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';

export interface CustomerServiceInfoListProps
  extends ComponentPropsWithoutRef<'ul'> {
  items: {
    label: string;
    value?: ReactNode;
    valueList?: {
      label: string;
      value: ReactNode;
    }[];
  }[];
  columns?: number;
  labelWidth?: string;
}

export const CustomerServiceInfoList = ({
  className,
  items,
  columns = 3,
  labelWidth = '110px',
  style,
  ...rest
}: CustomerServiceInfoListProps) => {
  const classNames = clsx(styles.table, className);

  const inlineStyle = {
    ...style,
    '--columns': columns,
    '--label-width': labelWidth,
  } as CSSProperties;

  if (items.length === 0) {
    return <ul className={classNames} style={inlineStyle} {...rest}></ul>;
  }

  const renderValueList = (
    valueList: { label: string; value: ReactNode }[] | undefined,
  ) => {
    if (!valueList?.length) return null;
    return (
      <ul className={styles.subList}>
        {valueList.map((item, idx) => (
          <li key={`child-${String(idx)}`} className={styles.subItem}>
            <span className={styles['sub-label']}>{item.label}</span>
            <span className={styles['sub-value']}>{item.value}</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <ul className={classNames} style={inlineStyle} {...rest}>
      {items.map((item, index) => (
        <li key={`item-${String(index)}`} className={styles.row}>
          <div
            className={clsx(
              styles.item,
              item.valueList?.length && styles['item-with-sub'],
            )}
          >
            <div className={styles.label}>{item.label}</div>
            <div className={styles.value}>
              {item.value}
              {renderValueList(item.valueList)}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};
