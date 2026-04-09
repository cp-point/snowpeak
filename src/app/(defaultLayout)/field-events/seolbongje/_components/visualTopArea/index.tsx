'use client';

import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './VisualTopArea.module.scss';

export const VisualTopArea = () => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles['visual-wrap']}>
      <div className={styles['bg-wrap']}>
        <div className={styles['text-wrap']}>
          <div className={styles.logo}>
            <Image
              src={`/img/fieldEvents/seolbongje-logo-pc.webp`}
              alt="설봉제"
              width={isPc ? 422 : 243}
              height={isPc ? 134 : 77}
            />
          </div>
          <h4 className={styles.title}>스노우피크 설봉제</h4>
          {isPc ? (
            <span className={styles.desc}>
              스노우피크를 아껴주시는 고객분들께 깊은 감사의 마음을 담아
              <br /> 거점 직영 매장 및 전국 영업점에서 연 2회 (봄/가을) 개최하는
              감사제입니다.
              <br />
              <br /> 설봉제에 방문하시는 모든 분들이 축제의 시간을 즐겁게 보내실
              수 있도록
              <br /> 설봉제 한정 상품을 비롯한 다채로운 콘텐츠를 준비하여
              선보이고 있습니다.
            </span>
          ) : (
            <span className={styles.desc}>
              스노우피크를 아껴주시는 고객분들께 깊은 감사의 마음을 담아 거점
              직영 매장 및 전국 영업점에서 연 2회 (봄/가을) 개최하는
              감사제입니다.
              <br />
              <br /> 설봉제에 방문하시는 모든 분들이 축제의 시간을 즐겁게 보내실
              수 있도록 설봉제 한정 상품을 비롯한 다채로운 콘텐츠를 준비하여
              선보이고 있습니다.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
