'use client';

import clsx from 'clsx';
import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './LocalProject.module.scss';

export const LocalProject = () => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles['project-wrap']}>
      <ul>
        {/* <li className={styles['content-list']}>
          <h3 className={styles['content-title']}>
            순환을 만드는
            <br /> 지역 상생 프로젝트
          </h3>
          <div className={clsx(styles.cont, isPc ? '' : styles.col)}>
            <div className={styles.inner}>
              <div className={styles['hexagon-wrap']}>
                <div className={styles.hexagon}></div>
                <span className={styles['hexagon-text']}>
                  개최 지역의
                  <br /> 새로운 콘텐츠
                </span>
              </div>
              <span className={styles['icon-plus']}></span>
              <div className={styles['hexagon-wrap']}>
                <div className={styles.hexagon}></div>
                <span className={styles['hexagon-text']}>
                  스노우피크 유저와 <br /> 개최 지역의 연결
                </span>
              </div>
            </div>
            <div className={styles['text-wrap']}>
              <span className={styles.title}>Project Overview</span>
              <span className={styles.text}>
                {isPc ? (
                  <>
                    자연으로 돌아가자고 끊임없이 말하는 스노우피크는 각 지역의
                    새로운 관광 콘텐츠 개발,
                    <br /> 유저와 개최지 지역의 연결 등을 목표로 지역 상생을
                    시작합니다.
                  </>
                ) : (
                  <>
                    자연으로 돌아가자고 끊임없이 말하는 스노우피크는 각 지역의
                    새로운 관광 콘텐츠 개발, 유저와 개최지 지역의 연결 등을
                    목표로 지역 상생을 시작합니다.
                  </>
                )}
              </span>
              <span className={styles.title}>Project Goal</span>
              <span className={styles.text}>
                {isPc ? (
                  <>
                    스노우피크와 외부 협력사 모두 개최지 지역을 주제로 새로운
                    이야기를 풀어나갑니다.
                    <br /> 이 이야기는 지속적인 콘텐츠로 활용됩니다. 스노우피크
                    유저에게는 스노우피크 웨이를 통해
                    <br />
                    지역의 새로운 면을 선보이며 개최지 지역과 깊게 연결되는
                    경험을 제공합니다.
                  </>
                ) : (
                  <>
                    스노우피크와 외부 협력사 모두 개최지 지역을 주제로 새로운
                    이야기를 풀어나갑니다. 이 이야기는 지속적인 콘텐츠로
                    활용됩니다. 스노우피크 유저에게는 스노우피크 웨이를 통해
                    지역의 새로운 면을 선보이며 개최지 지역과 깊게 연결되는
                    경험을 제공합니다.
                  </>
                )}
              </span>
            </div>
          </div>
        </li> */}
        <li className={styles['content-list']}>
          <h3 className={clsx(styles['content-title'], styles.en)}>
            Key Point
          </h3>
          <div className={clsx(styles.cont, isPc ? '' : styles.row)}>
            <div className={styles.keypoint}>
              <Image
                src={
                  isPc
                    ? `/img/fieldEvents/content-keypoint-pc.webp`
                    : `/img/fieldEvents/content-keypoint.webp`
                }
                alt="스노우피크웨이"
                width={isPc ? 986 : 188}
                height={isPc ? 370 : 670}
              />
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
};
