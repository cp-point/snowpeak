import clsx from 'clsx';

import { DownloadIcon } from '@/components/icons';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';

import styles from './ManualBoardList.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface BoardItem {
  id: string;
  number: number;
  category: string;
  name: string;
  downloadUrl: string;
  productNumber: string;
}

export interface ManualBoardProps extends ComponentPropsWithRef<'ul'> {
  items: BoardItem[];
  className?: string;
}

export const ManualBoardList = ({ items, className }: ManualBoardProps) => {
  const classNames = clsx(styles['board-list'], className);

  return (
    <>
      {items.length > 0 ? (
        <ul className={classNames}>
          {items.map(item => (
            <li key={item.id} className={styles.item}>
              <span className={styles.number}>{item.number}</span>
              <span className={styles['title-box']}>
                <span className={styles.category}>{item.category}</span>
                <span className={styles['name-box']}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles['product-number']}>
                    {item.productNumber}
                  </span>
                </span>
              </span>
              <a href={item.downloadUrl} className={styles.download}>
                <span className="visible-pc">다운로드</span>
                <DownloadIcon size="2rem" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <EmptyPlaceholder>
            <EmptyPlaceholderWarningIcon />
            <EmptyPlaceholderDescription>
              등록된 게시물이 없습니다.
            </EmptyPlaceholderDescription>
          </EmptyPlaceholder>
          {/* <EmptyPlaceholder>
            <EmptyPlaceholderWarningIcon />
            <EmptyPlaceholderDescription>
              검색 결과가 없습니다.
              <br />
              입력한 내용을 다시 한번 확인해 주세요.
            </EmptyPlaceholderDescription>
          </EmptyPlaceholder> */}
        </>
      )}
    </>
  );
};
