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
          src={`/img/fieldEvents/starter-camp-pc.webp`}
          alt="스타터캠프"
          fill
          className={styles.img}
          style={{ objectFit: 'cover', objectPosition: '65% top' }}
        />
      </div>
      <div className={styles['bg-wrap']}>
        <div className={styles['text-wrap']}>
          <Image
            src={`/img/fieldEvents/starter-title-logo-pc.webp`}
            alt="스타터캠프"
            width={isPc ? 238 : 131}
            height={isPc ? 240 : 123}
            className={styles.logo}
          />
          <h4 className={styles.title}>
            {isPc ? (
              <>캠프 입문자를 위한 필드 이벤트</>
            ) : (
              <>
                캠프 입문자를 위한
                <br /> 필드 이벤트
              </>
            )}
          </h4>
          {isPc ? (
            <span className={styles.desc}>
              신규 유저를 대상으로 기본적인 텐트와 타프 등의 설영을 지원하고
              <br />
              제품의 올바른 사용 방법을 안내함으로써
              <br />
              스태프와 고객이 교감하고, 스노우피크에 소속감을 느낄 수 있는 첫
              필드 이벤트입니다.
            </span>
          ) : (
            <span className={styles.desc}>
              신규 유저를 대상으로 기본적인 텐트와
              <br />
              타프 등의 설영을 지원하고
              <br />
              제품의 올바른 사용 방법을 안내함으로써
              <br />
              스태프와 고객이 교감하고, 스노우피크에
              <br />
              소속감을 느낄 수 있는 첫 필드 이벤트입니다.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
