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
      title: '각 직영점 별 참가 유저 선정',
      text: '',
      desc: '＊회차 별 평균 18팀 참가',
    },
    {
      id: 3,
      title: '기본 참여 비용 : 100,000원',
      text: '',
      desc: '',
    },
  ];

  const programs = [
    {
      id: 1,
      img: `/img/fieldEvents/starter-img01-pc.webp`,
      title: '설영 지원 · 필드 교육',
      text: '제품 설영에 대한 지원을 진행하고 스태프의 제품 교육이 진행됩니다.',
    },
    {
      id: 2,
      img: `/img/fieldEvents/starter-img02-pc.webp`,
      title: '필드 워크숍',
      text: isPc ? (
        <>
          스노우피크 기어를 활용한 음식 만들기와 체험 놀이 등<br />
          다양한 워크숍을 진행합니다.
        </>
      ) : (
        <>
          스노우피크 기어를 활용한 음식 만들기와 체험 놀이 등 다양한 워크숍을
          진행합니다.
        </>
      ),
    },
    {
      id: 3,
      img: `/img/fieldEvents/starter-img03-pc.webp`,
      title: '모닥불 토크',
      text: isPc ? (
        <>
          모닥불에 둘러앉아 이야기를 나누고 스태프와 유저가 깊이 교감하는
          <br />
          시간입니다.
        </>
      ) : (
        <>
          모닥불에 둘러앉아 이야기를 나누고 스태프와 유저가 깊이 교감하는
          시간입니다.
        </>
      ),
    },
    {
      id: 4,
      img: `/img/fieldEvents/starter-img04-pc.webp`,
      title: '필드바',
      text: '모닥불 토크 진행 중 사케 또는 간단한 음료 시음 서비스를 제공합니다.',
    },
    {
      id: 5,
      img: `/img/fieldEvents/starter-img05-pc.webp`,
      title: '필드 키친',
      text: '스태프가 직접 요리한 가벼운 아침 식사를 제공합니다.',
    },
    {
      id: 6,
      img: `/img/fieldEvents/starter-img06-pc.webp`,
      title: '사진 촬영',
      text: '행사를 추억하고 기념할 수 있는 사진 촬영이 진행됩니다.',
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
          </div>
        </li>
        <li className={styles['content-list']}>
          <h3 className={styles['content-title']}>참가 안내</h3>
          <div className={clsx(styles.cont, isPc ? '' : styles.row)}>
            {isPc ? (
              <Image
                src={`/img/fieldEvents/content-process-pc.webp`}
                alt="스타터캠프"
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
                  alt="스타터캠프"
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
