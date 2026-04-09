'use client';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './PointList.module.scss';

export interface Point {
  id?: number;
  col1?: string;
  col2?: string;
  desc?: string;
  col3?: string;
  col4?: string;
  col5?: string;
  col6?: string;
  col7?: string;
}
interface PointItemProps {
  item: Point;
  index: number;
}
export const PointListItem = ({ item, index }: PointItemProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={styles['list-num']}>{index + 1}</div>
        {isPc ? (
          <>
            <div className={styles.col1}>{item.col1}</div>
            <div className={styles.col2}>{item.col2}</div>
            <div className={styles.col3}>{item.col3}</div>
            <div className={styles.col4}>{item.col4}</div>
            <div className={styles.col5}>{item.col5}</div>
            <div className={styles.col6}>{item.col6}</div>
            <div className={styles.col7}>{item.col7}</div>
          </>
        ) : (
          <div>
            <div className={styles.col1}>{item.col1}</div>
            <div>
              <span className={styles.col2}>{item.col2}</span>
              <span className={styles.col3}>{item.col3}</span>
            </div>
            <div className={styles.col4}>등급 : {item.col4}</div>
            <div className={styles.col5}>
              적립SPpt : {item.col5} / 사용SPpt : {item.col6}
            </div>
            <div className={styles.col7}>가맹점명 : {item.col7}</div>
          </div>
        )}
      </div>
    </li>
  );
};
