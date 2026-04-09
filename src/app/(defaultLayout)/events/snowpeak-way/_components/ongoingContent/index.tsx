'use client';

import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import { FieldEventsSlider } from '../fieldEventsSlider';
import styles from './OngoingContent.module.scss';

const productsData = [
  {
    id: '1',
    title: '웰컴 기프트',
    text: '모든 참가자에게 폐타프 업사이클링 굿즈, 필드 커피 드립백, 로프 체험 키트, 2025 SPW 기념 배지를 제공합니다.',
    imgSrc: '/@dummy/img/ongoing-content-img.webp',
  },
  {
    id: '2',
    title: '웰컴 기프트',
    text: '모든 참가자에게 폐타프 업사이클링 굿즈, 필드 커피 드립백, 로프 체험 키트, 2025 SPW 기념 배지를 제공합니다.',
    imgSrc: '/@dummy/img/ongoing-content-img.webp',
  },
  {
    id: '3',
    title: '웰컴 기프트',
    text: '모든 참가자에게 폐타프 업사이클링 굿즈, 필드 커피 드립백, 로프 체험 키트, 2025 SPW 기념 배지를 제공합니다.',
    imgSrc: '/@dummy/img/ongoing-content-img.webp',
  },
  {
    id: '4',
    title: '웰컴 기프트',
    text: '모든 참가자에게 폐타프 업사이클링 굿즈, 필드 커피 드립백, 로프 체험 키트, 2025 SPW 기념 배지를 제공합니다.',
    imgSrc: '/@dummy/img/ongoing-content-img.webp',
  },
  {
    id: '5',
    title: '웰컴 기프트',
    text: '모든 참가자에게 폐타프 업사이클링 굿즈, 필드 커피 드립백, 로프 체험 키트, 2025 SPW 기념 배지를 제공합니다.',
    imgSrc: '/@dummy/img/ongoing-content-img.webp',
  },
  {
    id: '6',
    title: '웰컴 기프트',
    text: '모든 참가자에게 폐타프 업사이클링 굿즈, 필드 커피 드립백, 로프 체험 키트, 2025 SPW 기념 배지를 제공합니다.',
    imgSrc: '/@dummy/img/ongoing-content-img.webp',
  },
  {
    id: '7',
    title: '웰컴 기프트',
    text: '모든 참가자에게 폐타프 업사이클링 굿즈, 필드 커피 드립백, 로프 체험 키트, 2025 SPW 기념 배지를 제공합니다.',
    imgSrc: '/@dummy/img/ongoing-content-img.webp',
  },
  {
    id: '8',
    title: '웰컴 기프트',
    text: '모든 참가자에게 폐타프 업사이클링 굿즈, 필드 커피 드립백, 로프 체험 키트, 2025 SPW 기념 배지를 제공합니다.',
    imgSrc: '/@dummy/img/ongoing-content-img.webp',
  },
];

export const OngoingContent = () => {
  const isPc = useBreakpoint('pc');
  return (
    <div className={styles['ongoing-wrap']}>
      <div className={styles.inner}>
        {isPc ? (
          <div className={styles['content-wrap']}>
            {productsData.map(item => {
              return (
                <div key={item.id} className={styles['content-inner']}>
                  <div className={styles['content-image']}>
                    <Image
                      width={286}
                      height={216}
                      src={item.imgSrc}
                      alt={item.text}
                      sizes="(max-width: 1200px) 100vw, 286px"
                    />
                  </div>
                  <div className={styles['content-info']}>
                    <h3 className={styles['content-info-title']}>
                      {item.title}
                    </h3>
                    <span className={styles['content-info-text']}>
                      {item.text}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <>
            <FieldEventsSlider products={productsData} />
          </>
        )}
      </div>
    </div>
  );
};
