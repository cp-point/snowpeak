'use client';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CafeDiningIntro.module.scss';

export const CafeDiningIntro = () => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles.intro}>
      <div className={styles.video}>
        <video
          src={
            isPc
              ? '/img/cafeDining/intro-pc.webm'
              : '/img/cafeDining/intro.webm'
          }
          preload="auto"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    </div>
  );
};
