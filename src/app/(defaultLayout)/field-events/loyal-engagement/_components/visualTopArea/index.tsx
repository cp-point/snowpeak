'use client';

import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './VisualTopArea.module.scss';

export const VisualTopArea = () => {
  const isPc = useBreakpoint('pc');

  return (
    <div>
      <div className={styles['img-wrap']}>
        <Image
          src={`/img/fieldEvents/snowpeak-loyal-pc.webp`}
          alt="로얄인게이지먼트"
          fill
          className={styles.img}
          style={{ objectFit: 'cover', objectPosition: '65% top' }}
        />
      </div>
      <div className={styles['bg-wrap']}>
        <div className={styles['text-wrap']}>
          <Image
            src={`/img/fieldEvents/loyal-logo-pc.webp`}
            alt="로얄인게이지먼트"
            width={466}
            height={129}
            className={styles.logo}
          />
          <h4 className={styles.title}>
            {isPc ? (
              <>
                Diamond, Sapphire 등급
                <br /> 유저들을 위한 연말 이벤트
              </>
            ) : (
              <>
                Diamond, Sapphire 등급
                <br /> 유저들을 위한 연말 이벤트
              </>
            )}
          </h4>
          {isPc ? (
            <span className={styles.desc}>
              다이아몬드, 사파이어 등급의 유저분들을 대상으로 열리는 연말
              이벤트입니다.
              <br /> 한 해 보내주신 사랑에 보답하는 마음으로 따뜻하고도 근사한
              식사를 차리고,
              <br /> 연말 분위기에 걸맞는 공연과, 내년도 스노우피크가 가야할
              길을 함께 나누는 등<br /> 두루 감사의 마음을 담아 준비한
              자리입니다.
            </span>
          ) : (
            <span className={styles.desc}>
              다이아몬드, 사파이어 등급의 유저분들을 대상으로 열리는 연말
              이벤트입니다. 한 해 보내주신 사랑에 보답하는 마음으로 따뜻하고도
              근사한 식사를 차리고, 연말 분위기에 걸맞는 공연을 열고, 내년도
              스노우피크가 가야할 길을 함께 나누는 등 두루 감사의 마음을 담아
              준비한 자리입니다.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
