import Image from 'next/image';
import Link from 'next/link';

import { Tag } from '@/components/others/tag';

import styles from './PromotionList.module.scss';

import type { Route } from 'next/types';

export interface PromotionItem {
  id: string;
  imgUrl: string;
  href: Route;
  type: 'gear' | 'apparel';
}

export interface PromotionListProps {
  data: PromotionItem[];
}

export const PromotionList = ({ data }: PromotionListProps) => {
  return (
    <ul className={styles['promotion-list']}>
      {data.map(item => {
        return (
          <li key={item.id} className={styles.item}>
            <Link href={item.href} className={styles.link}>
              <Image
                src={item.imgUrl}
                alt={item.id}
                width={686}
                height={304}
                sizes="(max-width: 1200px) 100vw, 684px"
                className={styles.image}
              />
              <span className={styles.tags}>
                {item.type === 'gear' && <Tag size="small">Gear</Tag>}
                {item.type === 'apparel' && <Tag size="small">Apparel</Tag>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
