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
        <>각 직영점 유선 또는 카카오톡 채널 접수</>
      ) : (
        <>
          각 직영점 유선 <br />
          또는 카카오톡 채널 접수
        </>
      ),
      text: '팀 당 성인 2인 / 미성년자 2인 (총 4인)',
      desc: '＊가족 구성원에 한해 성인 4인 가능',
    },
    {
      id: 2,
      title: '프로모션과 주관 참가 유저 선정',
      desc: '＊토/일 각 200팀 모집',
    },
    {
      id: 3,
      title: '참가비 없음',
    },
  ];

  const programs = [
    {
      id: 1,
      img: `/img/fieldEvents/loyal-img01-pc.webp`,
      title: 'New Products',
      text: isPc ? (
        <>
          내년도 신제품 출시 전 로열 커스터머 분들께
          <br /> 가장 먼저 선보이며 신제품 체험의 기회를 제공합니다.
        </>
      ) : (
        <>
          내년도 신제품 출시 전 로열 커스터머 분들께 가장 먼저 선보이며 신제품
          체험의 기회를 제공합니다.
        </>
      ),
    },
    {
      id: 2,
      img: `/img/fieldEvents/loyal-img02-pc.webp`,
      title: 'Contents',
      text: isPc ? (
        <>
          스노우피크의 헤리티지를 안내하고
          <br />
          관련된 다채로운 컨텐츠를 함께 나눕니다.
        </>
      ) : (
        <>
          스노우피크의 헤리티지를 안내하고 관련된 다채로운 컨텐츠를 함께
          나눕니다.
        </>
      ),
    },
    {
      id: 3,
      img: `/img/fieldEvents/loyal-img03-pc.webp`,
      title: 'Concert',
      text: isPc ? (
        <>
          무르익은 연말 분위기에 맞는 공연을 비롯하여
          <br />
          유저 모두가 참여할 수 있는 워크숍 등을 준비합니다.
        </>
      ) : (
        <>
          무르익은 연말 분위기에 맞는 공연을 비롯하여 유저 모두가 참여할 수 있는
          워크숍 등을 준비합니다.
        </>
      ),
    },
  ];

  return (
    <div className={styles['content-wrap']}>
      <ul>
        <li className={styles['content-list']}>
          <h3 className={styles['content-title']}>참가 등급 안내</h3>
          <div className={clsx(styles.cont, styles.grade)}>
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
                alt="스페셜미팅"
                width={946}
                height={220}
                className={styles['img-progress']}
              />
            ) : (
              <div className={styles.process}>
                <div className={styles['process-img-wrap']}>
                  <span className={styles.process01}></span>
                </div>
                <span className={styles.arrow}></span>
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
        <li className={styles['content-list']}>
          <h3 className={styles['content-title']}>프로그램</h3>
          <ul className={styles.cont}>
            {programs.map(item => (
              <li key={item.id} className={styles['program-list']}>
                <Image
                  src={item.img}
                  alt="스페셜미팅"
                  width={840}
                  height={520}
                  className={styles['program-img']}
                />
                <div className={styles['program-text-wrap']}>
                  <p className={styles['program-title']}>{item.title}</p>
                  <p className={styles['program-text']}>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </div>
  );
};
