'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// import Link from 'next/link';

// import { LongArrow } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CampfieldSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

const CampfieldSection = () => {
  const isPc = useBreakpoint('pc');
  const campfieldSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!campfieldSectionRef.current) return;

      const section = campfieldSectionRef.current;
      const videoArea = section.querySelector(`.${styles['video-area']}`);
      if (!(videoArea instanceof HTMLElement)) return;

      if (isPc) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top-=200px bottom',
          end: 'bottom+=200px top',
          scrub: true,
          onUpdate: self => {
            const isVisible = self.progress > 0 && self.progress < 1;
            videoArea.style.position = isVisible ? 'fixed' : 'static';
            videoArea.style.opacity = isVisible ? '1' : '0';
          },
        });
      } else {
        videoArea.style.position = 'static';
        videoArea.style.opacity = '1';

        gsap.from(section, {
          y: 200,
          opacity: 0,
          duration: 1,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top bottom',
          },
        });
      }
    }, campfieldSectionRef);

    return () => {
      ctx.revert();
    };
  }, [isPc]);

  return (
    <div ref={campfieldSectionRef} className={styles['campfield-section']}>
      <div className={styles.inner}>
        <div className={styles['section-title']}>Campfield</div>
        <div className={styles['content-wrap']}>
          <div className={styles['video-area']}>
            <video autoPlay muted loop playsInline preload="metadata">
              <source src="/img/main/campfield-01.webm" type="video/webm" />
            </video>
          </div>
          <div className={`${styles['text-area']} text-area`}>
            <div className={styles.wrap}>
              <div>
                <div className={styles.title}>Campfield</div>
                <div className={styles.headline}>자연과 사람,</div>
                <div className={styles.description}>
                  우리 모두가 공존하는 플랫폼 <br />
                  머무름을 넘어 새로운 연결을 제안합니다.
                </div>
              </div>
              {/* <ul className={styles['link-list']}>
                <li>
                  <Link href="#">
                    캠프필드 자세히 보기
                    <LongArrow size={isPc ? '4.2rem' : '3.6rem'} />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    예약하러 가기
                    <LongArrow size={isPc ? '4.2rem' : '3.6rem'} />
                  </Link>
                </li>
              </ul> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampfieldSection;
