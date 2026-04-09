'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ProgramSection.module.scss';

// 더미 이미지
const images = ['/img/main/program-01.webp', '/img/main/program-02.webp'];

const ProgramSection = () => {
  const isPc = useBreakpoint('pc');
  const programSectionRef = useRef<HTMLDivElement | null>(null);
  const rollingRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const imageCount = images.length;

  const duplicationFactor = imageCount <= 2 ? 7 : imageCount <= 5 ? 6 : 5;
  const rollingImages = Array.from({ length: duplicationFactor }).flatMap(
    () => images,
  );

  useEffect(() => {
    const el = rollingRef.current;
    if (!el) return;

    const totalWidth = el.scrollWidth / duplicationFactor;
    const speed = 120;
    const duration = totalWidth / speed;

    const tween = gsap.fromTo(
      el,
      { x: 0 },
      {
        x: -totalWidth,
        duration,
        ease: 'none',
        repeat: -1,
      },
    );

    tweenRef.current = tween;

    return () => {
      tween.kill();
    };
  }, [isPc, duplicationFactor]);

  return (
    <div className={styles['program-section']} ref={programSectionRef}>
      <div className={styles.inner}>
        <div className={styles['section-title']}>
          스타터 캠프
          <span className={styles.subtitle}>2025 스타터 캠프 인 서울</span>
        </div>
        <div className={styles['rolling-wrapper']}>
          <div className={styles.rolling} ref={rollingRef}>
            {rollingImages.map((src, index) => (
              <div key={index} className={styles['rolling-item']}>
                <button
                  key={index}
                  className={styles['rolling-item']}
                  onMouseEnter={() => {
                    tweenRef.current?.pause();
                  }}
                  onMouseLeave={() => {
                    tweenRef.current?.play();
                  }}
                >
                  <Image
                    src={src}
                    alt="2025 스타터 캠프 인 서울"
                    width={420}
                    height={420}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramSection;
