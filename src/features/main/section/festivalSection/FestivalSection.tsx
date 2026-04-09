'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { SwipeIndicator } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './FestivalSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

const imageSources = [
  '/img/main/festival-02.webp',
  '/img/main/festival-03.webp',
  '/img/main/festival-04.webp',
  '/img/main/festival-05.webp',
  '/img/main/festival-06.webp',
  '/img/main/festival-07.webp',
  '/img/main/festival-08.webp',
  '/img/main/festival-09.webp',
];

const FestivalSection = () => {
  const isPc = useBreakpoint('pc');
  const festivalSectionRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [scrollLength, setScrollLength] = useState(0);

  useEffect(() => {
    const section = festivalSectionRef.current;
    const scrollArea = scrollAreaRef.current;
    if (!section || !scrollArea) return;

    const images = scrollArea.querySelectorAll('img');
    let loaded = 0;

    const onLoad = () => {
      loaded++;
      if (loaded === images.length) {
        setTimeout(() => {
          ScrollTrigger.refresh(true);
          setIsReady(true);
        }, 300);
      }
    };

    images.forEach(img => {
      if (img.complete) {
        onLoad();
      } else {
        img.addEventListener('load', onLoad);
      }
    });

    return () => {
      images.forEach(img => {
        img.removeEventListener('load', onLoad);
      });
    };
  }, []);

  const handleScrollMotion = () => {
    const section = festivalSectionRef.current;
    const scrollArea = scrollAreaRef.current;
    if (!section || !scrollArea) return;

    const panels = gsap.utils.toArray<HTMLElement>('.panel');
    const calculatedScrollLength = scrollArea.scrollWidth - section.offsetWidth;
    setScrollLength(calculatedScrollLength);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: `+=${calculatedScrollLength.toString()}`,
        scrub: 1.5,
        pin: true,
        pinSpacing: false,
        anticipatePin: 0,
        invalidateOnRefresh: true,
      },
    });

    tl.to(panels[0], {
      x: -calculatedScrollLength * 0.6,
      ease: 'power3.out',
    });

    tl.to(
      panels.slice(1),
      {
        x: -calculatedScrollLength,
        stagger: 0.02,
        ease: 'power2.out',
      },
      0,
    );
  };

  useEffect(() => {
    if (!isReady || !isPc) return;
    const ctx = gsap.context(() => {
      handleScrollMotion();
    }, festivalSectionRef);

    return () => {
      ctx.revert();
    };
  }, [isReady, isPc]);
  return (
    <>
      <div ref={festivalSectionRef} className={styles['festival-section']}>
        <div className={styles.inner}>
          <div className={styles['section-title']}>Autumn Festival</div>
          <div ref={scrollAreaRef} className={styles['image-area']}>
            <div className={`${styles.main} panel`}>
              <Image
                src="/img/main/festival-01.webp"
                alt="festival"
                width={isPc ? 609 : 302}
                height={isPc ? 604 : 860}
              />
            </div>
            <div className={styles.sub}>
              {imageSources.map((src, index) => (
                <div
                  key={index}
                  className={`${styles.wrap} panel`}
                  data-index={index + 1}
                >
                  <Image
                    priority
                    src={src}
                    alt="festival"
                    width={240}
                    height={320}
                  />
                </div>
              ))}
            </div>
            <div className={`${styles['swipe-indicator']} visible-mob`}>
              <SwipeIndicator size="80" />
            </div>
          </div>
          <div className={styles['text-area']}>
            <div className={styles.title}>Autumn Festival</div>
            <div className={styles.headline}>가을, 그리고 축제</div>
            <div className={styles.description}>
              {isPc ? (
                <>
                  설봉제는 스노우피크를 사랑해 주시는 유저 여러분들에게
                  <br />
                  감사한 마음을 담아 개최하는 스노우피크의 감사제입니다.
                </>
              ) : (
                <>
                  설봉제는 유저 여러분들에게 감사한 마음을 담아
                  <br />
                  개최하는 스노우피크의 감사제입니다.
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <div
        className="visible-pc"
        style={{
          width: '100%',
          height: scrollLength,
          backgroundColor: 'var(--white-color)',
        }}
      />
    </>
  );
};

export default FestivalSection;
