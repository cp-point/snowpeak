'use client';

import { useState } from 'react';
import clsx from 'clsx';
import Link from 'next/link';

import { CampStyleScroller } from '@/app/(defaultLayout)/campfield/camps/_components/campStyleScroller';
import { LongArrow } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CampStyle.module.scss';

const campStyleScrollerItems = [
  {
    id: '1',
    name: '캠핑',
    src: '/@dummy/img/campstyle-1-img.webp',
    href: '#',
    desc: '넓은 필드에서 자유로운 캠핑을 즐겨보세요. (주차장 주차)',
    booking: true,
  },
  {
    id: '2',
    name: '오토캠핑',
    src: '/@dummy/img/campstyle-2-img.webp',
    href: '#',
    desc: '',
    booking: true,
  },
  {
    id: '3',
    name: '텐트 스위트',
    src: '/@dummy/img/campstyle-1-img.webp',
    href: '#',
    desc: '스노우피크 스타일의 캠핑을 완벽하게 느껴보세요.',
    booking: true,
  },
  {
    id: '4',
    name: '쥬바코',
    src: '/@dummy/img/campstyle-2-img.webp',
    href: '#',
    desc: '고요하고 아늑한 공간에서 자연의 편안함을 경험하세요.',
    booking: false,
  },
  {
    id: '5',
    name: '캠핑',
    src: '/@dummy/img/campstyle-1-img.webp',
    href: '#',
    desc: '넓은 필드에서 자유로운 캠핑을 즐겨보세요. (주차장 주차)',
    booking: true,
  },
  {
    id: '6',
    name: '오토캠핑',
    src: '/@dummy/img/campstyle-2-img.webp',
    href: '#',
    desc: '넓은 필드에서 자유로운 캠핑을 즐겨보세요. (텐트 옆 주차)',
    booking: true,
  },
  {
    id: '7',
    name: '텐트 스위트',
    src: '/@dummy/img/campstyle-1-img.webp',
    href: '#',
    desc: '스노우피크 스타일의 캠핑을 완벽하게 느껴보세요.',
    booking: true,
  },
  {
    id: '8',
    name: '쥬바코',
    src: '/@dummy/img/campstyle-2-img.webp',
    href: '#',
    desc: '고요하고 아늑한 공간에서 자연의 편안함을 경험하세요.',
    booking: true,
  },
];

export const CampStyle = () => {
  const isPC = useBreakpoint('pc');
  const [currentNumber, setCurrentNumber] = useState(0);

  return (
    <div className={clsx(styles['camps-content-section'])}>
      <div className={clsx(styles['camps-content-title'])}>
        <span className={styles.txt}>캠핑 스타일을 선택해 주세요.</span>
        <span className={styles['camps-landing-txt']}>
          <Link href="#">숙박 유형 상세 정보</Link>
          <LongArrow size={isPC ? '4rem' : '3.2rem'} />
        </span>
      </div>
      <CampStyleScroller
        data={campStyleScrollerItems}
        currentNumber={currentNumber}
        onActiveIndexChange={index => {
          setCurrentNumber(index);
        }}
      />
    </div>
  );
};
