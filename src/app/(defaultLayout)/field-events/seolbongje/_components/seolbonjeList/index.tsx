'use client';

import clsx from 'clsx';
import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './SeolbonjeList.module.scss';

export const SeolbongjeList = () => {
  const isPc = useBreakpoint('pc');
  return (
    <>
      <div className={styles.content}>
        <div className={styles.row}>
          <div className={styles['text-wrap']}>
            <h3 className={styles.title}>봄 설봉제</h3>
            <span className={styles.text}>
              {isPc ? (
                <>
                  푸른 하늘과 초록 잎사귀 아래에서, 유저분들과의 만남을 기다리고
                  있습니다.
                </>
              ) : (
                <>
                  푸른 하늘과 초록 잎사귀 아래에서,
                  <br /> 유저분들과의 만남을 기다리고 있습니다.
                </>
              )}
            </span>
          </div>

          <Image
            src={
              isPc
                ? `/img/fieldEvents/seolbongje-spring-pc.webp`
                : `/img/fieldEvents/seolbongje-spring.webp`
            }
            alt="봄 설봉제"
            width={isPc ? 1660 : 343}
            height={isPc ? 810 : 723}
            className={clsx(styles.img, styles.right)}
          />
        </div>
        <div className={styles.row}>
          <div className={styles['text-wrap']}>
            <h3 className={styles.title}>가을 설봉제</h3>
            <span className={styles.text}>
              {isPc ? (
                <>
                  즐거운 음악 소리와 단풍이 깃든 가을 하늘 아래, 유저분들과의
                  만남을 기다리고 있습니다.
                </>
              ) : (
                <>
                  즐거운 음악 소리와 단풍이 깃든 가을 하늘 아래,
                  <br /> 유저분들과의 만남을 기다리고 있습니다.
                </>
              )}
            </span>
          </div>

          <Image
            src={
              isPc
                ? `/img/fieldEvents/seolbongje-autumn-pc.webp`
                : `/img/fieldEvents/seolbongje-autumn.webp`
            }
            alt="가을 설봉제"
            width={isPc ? 1660 : 343}
            height={isPc ? 810 : 723}
            className={clsx(styles.img, styles.left)}
          />
        </div>
      </div>
    </>
  );
};
