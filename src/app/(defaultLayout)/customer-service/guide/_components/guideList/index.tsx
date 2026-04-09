import Image from 'next/image';
import Link from 'next/link';

import { Tag } from '@/components/others/tag';

import styles from './GuideList.module.scss';

import type { Route } from 'next';

export interface GuideItem {
  id: string;
  image: string;
  title: string;
  tag: string;
  date: string;
  href: Route;
}

export const GuideList = ({ items }: { items: GuideItem[] }) => {
  return (
    <div className={styles.container}>
      {items.map(item => (
        <Link href={item.href} className={styles.item} key={item.id}>
          <figure className={styles.figure}>
            <Image
              priority
              src={item.image}
              width={226}
              height={226}
              alt={item.title}
              className={styles.img}
            />
            <Tag className={styles.tag}>{item.tag}</Tag>
          </figure>
          <p className={styles.title}>{item.title}</p>
          <p className={styles.date}>{item.date}</p>
        </Link>
      ))}

      {/* <EmptyPlaceholder className={styles.empty}>
        <EmptyPlaceholderWarningIcon />
        <EmptyPlaceholderDescription>
          등록된 게시물이 없습니다.
        </EmptyPlaceholderDescription>
      </EmptyPlaceholder> */}

      {/* <EmptyPlaceholder className={styles.empty}>
        <EmptyPlaceholderWarningIcon />
        <EmptyPlaceholderDescription>
          검색 결과가 없습니다.
          <br />
          입력한 내용을 다시 한번 확인해 주세요.
        </EmptyPlaceholderDescription>
      </EmptyPlaceholder> */}
    </div>
  );
};
