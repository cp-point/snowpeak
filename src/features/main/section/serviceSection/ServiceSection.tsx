'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

import { LongArrow } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ServiceSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

const ServiceSection = () => {
  const serviceSectionRef = useRef<HTMLDivElement>(null);
  const isPc = useBreakpoint('pc');
  const [isActiveNumber, setIsActiveNumber] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!serviceSectionRef.current) return;

      gsap.from(serviceSectionRef.current, {
        y: 200,
        opacity: 0,
        duration: 1,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: serviceSectionRef.current,
          start: 'top bottom',
          end: 'top bottom',
        },
      });
    }, serviceSectionRef);

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
    };
  }, [isPc]);

  return (
    <div ref={serviceSectionRef} className={styles['service-section']}>
      <div className={styles.inner}>
        <div
          role="button"
          tabIndex={0}
          className={clsx(
            styles.group,
            isActiveNumber === 0 && styles['is-active'],
          )}
          onMouseEnter={() => {
            if (!isPc) return;

            setIsActiveNumber(0);
          }}
        >
          <div className={styles['text-area']}>
            <div className={styles.title}>User Service</div>
            <div className={styles.headline}>평생, 함께하다</div>
            <div className={styles.description}>
              가족의 추억으로 이어지는 것,
              {isPc ? '' : <br />}
              스노우피크에게 더 이상의 행복은 없습니다.
            </div>
            <div className={styles['link-area']}>
              <div>
                <Link href="/">
                  서비스 접수
                  <LongArrow size="4.2rem" />
                </Link>
              </div>
              <div>
                <Link href="/">
                  자세히 보기
                  <LongArrow size="4.2rem" />
                </Link>
              </div>
            </div>
          </div>
          <div className={styles.dim}></div>
        </div>
        <div
          role="button"
          tabIndex={0}
          className={clsx(
            styles.group,
            isActiveNumber === 1 && styles['is-active'],
          )}
          onMouseEnter={() => {
            if (!isPc) return;

            setIsActiveNumber(1);
          }}
        >
          <div className={styles['text-area']}>
            <div className={styles.title}>Business Solution</div>
            <div className={styles.headline}>자연에서의 회복</div>
            <div className={styles.description}>
              자연 속에서 새로운 관계로 나아가는
              {isPc ? '' : <br />}
              기업 교육 프로그램
            </div>
            <div className={styles['link-area']}>
              <Link href="/">
                자세히 보기
                <LongArrow size="4.2rem" />
              </Link>
            </div>
          </div>
          <div className={styles.dim}></div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSection;
