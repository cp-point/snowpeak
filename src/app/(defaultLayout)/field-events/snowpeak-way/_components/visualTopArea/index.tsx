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
              src={`/img/fieldEvents/way-title-logo-pc.webp`}
              alt="스노우피크웨이"
              width={268}
              height={225}
            />
          </div>
          <h4 className={styles.title}>
            {isPc ? (
              <>유저와 스태프가 함께 만들어가는 커뮤니티</>
            ) : (
              <>
                유저와 스태프가
                <br />
                함께 만들어가는 커뮤니티
              </>
            )}
          </h4>
          {isPc ? (
            <span className={styles.desc}>
              1998년, 일본 본사에서 40명 남짓한 직원으로 시작한 스노우피크
              고유의 필드 이벤트는
              <br />
              한국에서도 2009년을 시작으로 지금까지 이어지고 있습니다.
            </span>
          ) : (
            <span className={styles.desc}>
              1998년, 일본 본사에서 40명 남짓한 직원으로 시작한
              <br /> 스노우피크 고유의 필드 이벤트는
              <br /> 한국에서도 2009년을 시작으로
              <br /> 지금까지 이어지고 있습니다.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
