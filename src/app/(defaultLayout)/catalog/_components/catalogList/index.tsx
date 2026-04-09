'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { MoreButton } from '@/components/buttons/moreButton';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';

import styles from './catalogList.module.scss';

const catalogData = [
  {
    id: 1,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 2,
    image: '/@dummy/img/catalog-2.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 3,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 4,
    image: '/@dummy/img/catalog-2.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 5,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 6,
    image: '/@dummy/img/catalog-2.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 7,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 8,
    image: '/@dummy/img/catalog-2.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 9,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 10,
    image: '/@dummy/img/catalog-2.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 11,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 12,
    image: '/@dummy/img/catalog-2.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 13,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 14,
    image: '/@dummy/img/catalog-2.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 15,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
  {
    id: 16,
    image: '/@dummy/img/catalog-1.jpg',
    title: '2024 Outdoor Lifestyle Catalog',
    date: '2024.01.01',
    href: '#',
  },
];

export const CatalogList = () => {
  const [sort, setSort] = useState('latest');

  return (
    <>
      <ContentHeader>
        <ContentHeaderRight>
          <Select value={sort} size="small" onValueChange={setSort}>
            <SelectOption value="latest">최신순</SelectOption>
            <SelectOption value="oldest">오래된순</SelectOption>
          </Select>
        </ContentHeaderRight>
      </ContentHeader>
      {catalogData.length ? (
        <>
          <ul className={styles.list}>
            {catalogData.map(item => (
              <li key={item.id}>
                <article className={styles.item}>
                  <Link
                    href={item.href}
                    target="_blank"
                    className={styles.link}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={328}
                      height={328}
                      className={styles.image}
                    />
                    <div className={styles.content}>
                      <h3 className={styles.title}>{item.title}</h3>
                      <p className={styles.date}>{item.date}</p>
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
            등록된 카달로그가 없습니다.
          </EmptyPlaceholderDescription>
        </EmptyPlaceholder>
      )}
    </>
  );
};
