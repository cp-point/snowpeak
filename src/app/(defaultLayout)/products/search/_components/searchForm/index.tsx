'use client';

import { useState } from 'react';

import { ButtonScroller } from '@/app/(defaultLayout)/products/search/_components/buttonScroller';
import { SearchBox } from '@/components/inputs/searchBox';

import styles from './SearchForm.module.scss';

const data = [
  { id: 'Gear', label: 'Gear' },
  { id: 'Apparel', label: 'Apparel' },
];

export const SearchForm = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles['search-form']}>
      <div className={styles.left}>
        <h3 className={styles.title}>
          <span>리빙</span>에 대한 검색 결과
        </h3>
        <ButtonScroller
          slides={data}
          activeIndex={activeIndex}
          onActiveIndexChange={value => {
            setActiveIndex(value);
          }}
          className={styles.scroller}
        />
      </div>
      <div className={styles.right}>
        <SearchBox variant="underline" block className={styles['search-box']} />
      </div>
    </div>
  );
};
