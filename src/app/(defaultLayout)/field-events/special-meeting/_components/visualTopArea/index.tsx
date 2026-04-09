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
          src={`/img/fieldEvents/special-meeting-pc.webp`}
          alt="스페셜미팅"
          fill
          className={styles.img}
          style={{ objectFit: 'cover', objectPosition: '65% top' }}
        />
      </div>
      <div className={styles['bg-wrap']}>
        <div className={styles['text-wrap']}>
          <Image
            src={`/img/fieldEvents/meeting-logo-pc.webp`}
            alt="스페셜미팅"
            width={805}
            height={193}
            className={styles.logo}
          />
          <h4 className={styles.title}>
            {isPc ? (
              <>
                Diamond, Sapphire, Black 등급
                <br /> 유저들을 위한 연말 이벤트
              </>
            ) : (
              <>
                Diamond, Sapphire, Black 등급
                <br /> 유저들을 위한 연말 이벤트
              </>
            )}
          </h4>
          {isPc ? (
            <span className={styles.desc}>
              다이아몬드, 사파이어, 블랙 등급의 유저분들을 대상으로 열리는 연말
              이벤트입니다.
              <br /> 내년도 신제품 출시 전 체험 기회를 제공하고, 스노우피크가
              내년에 걸어갈 길을 투명하게 공유합니다.
              <br /> 충만한 한 끼 식사 및 유저분들 모두가 즐길 수 있는 공연과
              이벤트를 정성껏 준비합니다.
            </span>
          ) : (
            <span className={styles.desc}>
              다이아몬드, 사파이어, 블랙 등급의 유저분들을 대상으로 열리는 연말
              이벤트입니다. 내년도 신제품 출시 전 체험 기회를 제공하고,
              스노우피크가 내년에 걸어갈 길을 투명하게 공유합니다. 충만한 한 끼
              식사 및 유저분들 모두가 즐길 수 있는 공연과 이벤트를 정성껏
              준비합니다.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
