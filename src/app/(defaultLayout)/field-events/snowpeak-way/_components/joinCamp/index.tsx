'use client';

import clsx from 'clsx';
import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './JoinCamp.module.scss';

export const JoinCamp = () => {
  const isPc = useBreakpoint('pc');

  const process = [
    {
      id: 1,
      title: isPc ? (
        <>공식 홈페이지 내 이벤트 페이지 접수</>
      ) : (
        <>
          공식 홈페이지 내<br /> 이벤트 페이지 접수
        </>
      ),
      text: (
        <>
          팀 당 성인 2인 / 미성년자 2인{' '}
          <span className={styles.str}>(총 4인)</span>
        </>
      ),
      desc: (
        <>
          ＊가족 구성원에 한해 성인 4인 가능 <br />
          ＊최대 5인 참가 가능
          <br />
          (48개월 이상 +30,000원 추가 결제)
        </>
      ),
    },
    {
      id: 2,
      title: '프로모션과 주관 참가 유저 선정',
      desc: (
        <>
          ＊회차 별 80팀 모집 (평균 70팀 ~ 80팀 참가)
          <br />
          ＊참가자 추가 모집은 평균 3~4차까지 진행
        </>
      ),
    },
    {
      id: 3,
      title: '기본 참여 비용 : 130,000원',
      desc: '추가 1인 : 30,000원',
    },
  ];

  return (
    <div className={styles['content-wrap']}>
      <ul>
        <li className={styles['content-list']}>
          <h3 className={styles['content-title']}>참가 등급 안내</h3>
          <div className={clsx(styles.cont, styles.grade)}>
            <span>
              <span className={clsx(styles.circle, styles.regular)}></span>
              Regular
            </span>
            <span>
              <span className={clsx(styles.circle, styles.silver)}></span>
              Silver
            </span>
            <span>
              <span className={clsx(styles.circle, styles.gold)}></span>
              Gold
            </span>
            <span>
              <span className={clsx(styles.circle, styles.platinum)}></span>
              Platinum
            </span>
            <span>
              <span className={clsx(styles.circle, styles.black)}></span>
              Black
            </span>
            <span>
              <span className={clsx(styles.circle, styles.sapphire)}></span>
              Sapphire
            </span>
            <span>
              <span className={clsx(styles.circle, styles.diamond)}></span>
              Diamond
            </span>
          </div>
        </li>
        <li className={styles['content-list']}>
          <h3 className={styles['content-title']}>참가 안내</h3>
          <div className={clsx(styles.cont, isPc ? '' : styles.row)}>
            {isPc ? (
              <Image
                src={`/img/fieldEvents/content-process-pc.webp`}
                alt="스노우피크웨이"
                width={946}
                height={220}
                className={styles['img-progress']}
              />
            ) : (
              <div className={styles.process}>
                <div className={styles['process-img-wrap']}>
                  <span className={styles.process01}></span>
                </div>
                <span className={clsx(styles.arrow, styles.lg)}></span>
                <div className={styles['process-img-wrap']}>
                  <span className={styles.process02}></span>
                </div>
                <span className={styles.arrow}></span>
                <div className={styles['process-img-wrap']}>
                  <span className={styles.process03}></span>
                </div>
              </div>
            )}
            <ul className={styles['process-list']}>
              {process.map(item => (
                <li key={item.id} className={styles['process-item']}>
                  <p className={styles['process-title']}>{item.title}</p>
                  {item.text && (
                    <p className={styles['process-text']}>{item.text}</p>
                  )}
                  <p className={styles['process-desc']}>{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ul>
    </div>
  );
};
