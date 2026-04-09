import Image from 'next/image';
import Link from 'next/link';

import { Tag } from '@/components/others/tag';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';

import styles from './StoreList.module.scss';

import type { Route } from 'next';

export interface StoreListData {
  image: string;
  name: string;
  service: string[];
  href: Route;
}

export const StoreList = ({ data }: { data: StoreListData[] }) => (
  <div className={styles.container}>
    {data.length === 0 && (
      <>
        {/* <EmptyPlaceholder className={styles.empty}>
          <EmptyPlaceholderWarningIcon />
          <EmptyPlaceholderDescription>
            등록된 게시물이 없습니다.
          </EmptyPlaceholderDescription>
        </EmptyPlaceholder> */}

        <EmptyPlaceholder className={styles.empty}>
          <EmptyPlaceholderWarningIcon />
          <EmptyPlaceholderDescription>
            검색 결과가 없습니다.
            <br />
            입력한 내용을 다시 한번 확인해 주세요.
          </EmptyPlaceholderDescription>
        </EmptyPlaceholder>
      </>
    )}
    {data.map((item, index) => (
      <Link
        key={`${item.name}-${String(index)}`}
        href={item.href}
        className={styles.item}
      >
        <figure>
          <div className={styles['img-box']}>
            <Image
              priority
              src={item.image}
              width={164}
              height={164}
              alt={`${item.name} 이미지`}
              className={styles.img}
            />

            <div className={styles['tag-box']}>
              {item.service.map(service => (
                <Tag key={service}>{service}</Tag>
              ))}
            </div>
          </div>
          <figcaption className={styles.name}>{item.name}</figcaption>
        </figure>
      </Link>
    ))}
  </div>
);
