'use client';

import Link from 'next/link';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ServiceList.module.scss';

import type { Route } from 'next';

export interface Service {
  id?: number;
  col1?: string;
  col2?: string;
  desc?: string;
  col3?: string;
  col4?: string;
  href?: Route;
}
interface ServiceItemProps {
  item: Service;
  index: number;
}
export const ServiceListItem = ({ item, index }: ServiceItemProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={styles['list-num']}>{index + 1}</div>
        {isPc ? (
          <>
            <div className={styles['service-number']}>{item.col1}</div>
            <div className={styles.title}>
              <Link href={item.href ?? ''}>
                {item.col2}
                <span className={styles.desc}>{item.desc}</span>
              </Link>
            </div>
          </>
        ) : (
          <div className={styles['middle-wrap']}>
            <div className={styles.col2}>{item.col1}</div>
            <div className={styles.title}>
              <Link href={item.href ?? '#'}>
                {item.col2}
                <span className={styles.desc}>{item.desc}</span>
              </Link>
            </div>
          </div>
        )}
        {isPc ? (
          <>
            <div className={styles.date}>{item.col3}</div>
            <div className={styles['btn-status-wrap']}>
              <span className={styles['text-status']}>{item.col4}</span>
            </div>
          </>
        ) : (
          <div className={styles['end-wrap']}>
            <div className={styles.date}>{item.col3}</div>
            <div className={styles['btn-col4-wrap']}>
              <span className={styles['text-status']}>{item.col4}</span>
            </div>
          </div>
        )}
      </div>
    </li>
  );
};
