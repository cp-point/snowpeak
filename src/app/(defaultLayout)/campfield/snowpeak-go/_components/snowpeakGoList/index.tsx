import Image from 'next/image';
import Link from 'next/link';

import { MoreButton } from '@/components/buttons/moreButton';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';

import styles from './SnowpeakGoList.module.scss';

import type { Route } from 'next/types';

export interface SnowpeakGoListData {
  id: number;
  image: string;
  title: string;
  type: string;
  href: Route;
}

export interface SnowpeakGoListProps {
  data: SnowpeakGoListData[];
}

export const SnowpeakGoList = ({ data }: SnowpeakGoListProps) => {
  return (
    <>
      {data.length ? (
        <>
          <ul className={styles.list}>
            {data.map(item => (
              <li key={item.id}>
                <article className={styles.item}>
                  <Link href={item.href} className={styles.link}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={328}
                      height={328}
                      className={styles.image}
                    />
                    <div className={styles.content}>
                      <p className={styles.type}>{item.type}</p>
                      <h3 className={styles.title}>{item.title}</h3>
                    </div>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <MoreButton color="black" className={styles['more-button']} />
          </div>
        </>
      ) : (
        <EmptyPlaceholder>
          <EmptyPlaceholderWarningIcon />
          <EmptyPlaceholderDescription>
            등록된 상품이 없습니다.
          </EmptyPlaceholderDescription>
        </EmptyPlaceholder>
      )}
    </>
  );
};
