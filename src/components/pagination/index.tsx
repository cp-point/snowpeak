import clsx from 'clsx';

import { Arrow, DoubleArrow } from '@/components/icons';

import styles from './Pagination.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface PaginationProps extends ComponentPropsWithRef<'div'> {
  pages: number[];
  currentPage: number;
}

export const Pagination = ({
  pages,
  currentPage,
  className,
  ...rest
}: PaginationProps) => {
  const classNames = clsx(styles.container, className);

  return (
    <div className={classNames} {...rest}>
      <button className={styles['arrow-button']} disabled>
        <DoubleArrow direction="left" />
      </button>

      <button className={styles['arrow-button']} disabled>
        <Arrow direction="left" />
      </button>

      <div className={styles['pages-container']}>
        {pages.map(pageNum => (
          <button
            key={pageNum}
            className={clsx(styles['page-button'], {
              [styles.active]: pageNum === currentPage,
            })}
          >
            {pageNum}
          </button>
        ))}
      </div>

      <button className={styles['arrow-button']}>
        <Arrow direction="right" />
      </button>

      <button className={styles['arrow-button']}>
        <DoubleArrow direction="right" />
      </button>
    </div>
  );
};
