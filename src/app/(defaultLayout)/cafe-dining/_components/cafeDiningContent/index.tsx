'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { LongArrow } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CafeDiningContent.module.scss';

export const CafeDiningContent = () => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <h3 className={styles['head-title']}>
          스노우피크의 철학을 담은
          <br /> <span>Cafe&Dining</span>
        </h3>
        <p className={styles['head-description']}>
          자연의 리듬을 따르는 메뉴를 선보입니다.
        </p>
        <div className={styles['head-image']}>
          <Image
            src={
              isPc
                ? '/img/cafeDining/image-1-pc.webp'
                : '/img/cafeDining/image-1.webp'
            }
            width={isPc ? 1400 : 343}
            height={isPc ? 540 : 240}
            alt="Cafe&Dining"
          />
        </div>
      </div>
      <div className={styles['section-container']}>
        <section className={styles.section}>
          <h4 className={styles['section-title']}>Snow Peak Cafe&Dining</h4>
          <p className={styles['section-sub-title']}>
            자연 속에서 나누는 행복 한 입
          </p>
          <p className={styles['section-description']}>
            스노우피크 카페&다이닝은 자연 속에서
            <br />
            소중한 사람과 나누는 맛있는 한끼를 소중히 여깁니다.
          </p>
          <Link href="#" className={styles['section-link']}>
            자세히 보기
            <LongArrow />
          </Link>
          <div
            className={clsx(styles['section-image-1'], styles['section-image'])}
          >
            <Image
              src={
                isPc
                  ? '/img/cafeDining/image-2-pc.webp'
                  : '/img/cafeDining/image-2.webp'
              }
              width={isPc ? 700 : 343}
              height={isPc ? 700 : 343}
              alt="Snow Peak Cafe&Dining"
            />
          </div>
        </section>
        <section className={styles.section}>
          <h4 className={styles['section-title']}>Snow Peak Cafe</h4>
          <p className={styles['section-sub-title']}>
            도심에서 만나는 삶 속의 자연,
            <br />
            쉼을 닮은 메뉴를 제공합니다.
          </p>
          <p className={styles['section-description']}>
            스노우피크 카페는 바쁜 도시 생활 속,
            <br />
            잠시 쉬었다 가는 여유를 제안합니다.
          </p>
          <Link href="#" className={styles['section-link']}>
            자세히 보기
            <LongArrow />
          </Link>
          <div
            className={clsx(styles['section-image-2'], styles['section-image'])}
          >
            <Image
              src={
                isPc
                  ? '/img/cafeDining/image-3-pc.webp'
                  : '/img/cafeDining/image-3.webp'
              }
              width={isPc ? 547 : 343}
              height={isPc ? 547 : 343}
              alt="Snow Peak Cafe"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
