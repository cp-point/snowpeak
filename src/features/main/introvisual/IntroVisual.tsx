'use client';

import { useCallback, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';
import Link from 'next/link';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './IntroVisual.module.scss';

import type { IntroData } from '../section/promotionsSection/PromotionsSection';
import type { SwiperClass } from 'swiper/react';

interface IntroVisualProps {
  promotionBannerWrapRef: React.RefObject<HTMLDivElement | null>;
  swiperRef: React.RefObject<SwiperClass | null>;
  introBackgroundRef: React.RefObject<HTMLDivElement | null>;
  introData: IntroData;
  hasIntroMedia: boolean;
  isEmptyBanner: boolean;
  showIntro: boolean;
  setShowIntro: (showIntro: boolean) => void;
}

const IntroVisual = ({
  promotionBannerWrapRef,
  swiperRef,
  introBackgroundRef,
  introData,
  hasIntroMedia,
  isEmptyBanner,
  showIntro,
  setShowIntro,
}: IntroVisualProps) => {
  const isPc = useBreakpoint('pc');
  const introVisualRef = useRef<HTMLDivElement>(null);
  const introTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const resetSwiper = useCallback(() => {
    const mainSwiper = swiperRef.current;
    if (!mainSwiper) return;

    mainSwiper.autoplay.stop();
    mainSwiper.slideTo(0);
  }, [swiperRef]);

  const fadeOutIntro = useCallback(() => {
    if (!isPc) return;

    const intro = introVisualRef.current;

    if (!intro) return;

    gsap.to(intro, {
      opacity: 0,
      duration: 0.8,
      onComplete: () => {
        intro.style.display = 'none';
        document.body.style.overflow = '';
      },
    });
  }, [introVisualRef, isPc]);

  const outroTimeline = useCallback(() => {
    if (!showIntro) return;

    const intro = introVisualRef.current;
    const promotionBannerWrap = promotionBannerWrapRef.current;
    const mainSwiper = swiperRef.current;

    if (!intro || !promotionBannerWrap || !mainSwiper) return;

    const introText = intro.querySelector(`.${styles['intro-text']}`);
    const skipBtn = intro.querySelector(`.${styles['skip-btn']}`);
    const introLogo = intro.querySelector(`.${styles['intro-logo']}`);
    const bannerImageArea =
      promotionBannerWrap.querySelector('.banner-image-area');

    if (!(bannerImageArea instanceof HTMLElement)) return;

    const rect = bannerImageArea.getBoundingClientRect();
    const tl2 = gsap.timeline({ defaults: { ease: 'slow' }, paused: true });

    tl2.clear();

    if (hasIntroMedia && !isEmptyBanner) {
      resetSwiper();
    }
    tl2
      .set([introText, skipBtn], { opacity: 0 })
      .to(intro, {
        width: bannerImageArea.offsetWidth,
        height: bannerImageArea.offsetHeight,
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX,
        duration: 0.8,
        delay: 0.2,
      })
      .to(introLogo, { opacity: 1, duration: 0.6, delay: 0.3 })
      .to(intro, {
        opacity: 0,
        duration: 0.8,
        delay: 1.2,
        onComplete: () => {
          mainSwiper.autoplay.start();
        },
      })
      .to(
        intro,
        {
          onStart: () => {
            promotionBannerWrap.style.opacity = '1';
          },
        },
        '<+0.3',
      )
      .to(intro, {
        display: 'none',
        onStart: () => {
          setShowIntro(false);
        },
      })
      .play();
  }, [
    promotionBannerWrapRef,
    swiperRef,
    hasIntroMedia,
    resetSwiper,
    isEmptyBanner,
    setShowIntro,
    showIntro,
  ]);

  const introTimeline = useCallback(() => {
    const intro = introVisualRef.current;

    if (!intro) return;

    const introText = intro.querySelector(`.${styles['intro-text']}`);
    const mark = intro.querySelector(`.${styles.mark}`);
    const bars = intro.querySelectorAll(`.${styles.bar}`);
    const introLogo = intro.querySelector(`.${styles['intro-logo']}`);
    const skipBtn = intro.querySelector(`.${styles['skip-btn']}`);
    const scrollIndicator = intro.querySelector(`.${styles.scrollIndicator}`);

    const tl = gsap.timeline({ defaults: { ease: 'slow' } });
    introTimelineRef.current = tl;

    tl.to(introText, {
      opacity: 1,
      duration: 1,
      delay: 0.6,
    })
      .to(
        introBackgroundRef.current,
        {
          duration: 0.1,
          onStart: () => {
            if (introBackgroundRef.current) {
              introBackgroundRef.current.style.display = 'none';
            }
          },
        },
        '<',
      )
      .from(mark, { width: 0, duration: 0.5 })
      .to(bars, { rotate: 30, duration: 0.4 })
      .to([bars[1], bars[2]], { rotate: 90, duration: 0.4 })
      .to(bars[2], { rotate: 150, duration: 0.4 })
      .to([introText, skipBtn], { opacity: 0, duration: 0.8, delay: 0.5 });

    if (isPc && !isEmptyBanner) {
      tl.call(() => {
        outroTimeline();
      });
    } else if (isPc && isEmptyBanner) {
      tl.to(introLogo, { opacity: 1, duration: 0.8, delay: 0.4 });
      tl.call(() => {
        setTimeout(() => {
          fadeOutIntro();
        }, 600);
      });
    } else if (!isPc) {
      tl.to(introLogo, { opacity: 1, duration: 0.8, delay: 0.4 });
      tl.to(scrollIndicator, { opacity: 1, duration: 0.8, delay: 0.6 });
      resetSwiper();
    }
  }, [
    outroTimeline,
    isPc,
    isEmptyBanner,
    fadeOutIntro,
    resetSwiper,
    introBackgroundRef,
  ]);

  const onClickSkipBtn = () => {
    if (isEmptyBanner) {
      fadeOutIntro();
      return;
    } else {
      introTimelineRef.current?.kill();
      outroTimeline();
    }
  };

  const onEndedVideo = () => {
    const intro = introVisualRef.current;
    if (!intro || isPc) return;

    gsap.to(intro, {
      opacity: 0,
      duration: 0.4,
      ease: 'power1.inOut',
      onComplete: () => {
        intro.style.display = 'none';
      },
    });
  };

  useEffect(() => {
    if (!showIntro) return;

    const ctx = gsap.context(() => {
      introTimeline();
    }, introVisualRef);

    return () => {
      ctx.revert();
    };
  }, [introTimeline, showIntro]);

  // 휠 스크롤 시 모션
  useEffect(() => {
    if (!isPc) return;

    const handleWheel = () => {
      if (isEmptyBanner) {
        fadeOutIntro();
      } else {
        introTimelineRef.current?.kill();
        outroTimeline();
      }
    };

    window.addEventListener('wheel', handleWheel, { once: true });
    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isPc, outroTimeline, isEmptyBanner, fadeOutIntro]);

  // 터치 & 스크롤 시 모션
  useEffect(() => {
    const intro = introVisualRef.current;
    const mainSwiper = swiperRef.current;

    if (isPc && !isEmptyBanner) return;
    if (!intro) return;

    const preventScroll = (e: Event) => {
      e.preventDefault();

      gsap.to(intro, {
        opacity: 0,
        duration: 0.8,
        onComplete: () => {
          intro.style.display = 'none';
          document.body.style.overflow = '';
          document.removeEventListener('touchmove', preventScroll);
          document.removeEventListener('wheel', preventScroll);
          mainSwiper?.autoplay.start();
        },
      });

      gsap.to(promotionBannerWrapRef.current, {
        opacity: 1,
        duration: 0.2,
      });
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('touchmove', preventScroll, { passive: false });
    document.addEventListener('wheel', preventScroll, { passive: false });

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('touchmove', preventScroll);
      document.removeEventListener('wheel', preventScroll);
    };
  }, [isPc, swiperRef, promotionBannerWrapRef, outroTimeline, isEmptyBanner]);

  // 리사이즈 시 모션 재구성
  useEffect(() => {
    const handleResize = () => {
      outroTimeline();
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [outroTimeline]);

  useEffect(() => {
    const promotionBannerWrap = promotionBannerWrapRef.current;
    const isIntroSection = window.scrollY < window.innerHeight;

    if (isIntroSection && showIntro) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      if (promotionBannerWrap) {
        promotionBannerWrap.style.opacity = '1';
      }
      if (introBackgroundRef.current) {
        introBackgroundRef.current.style.display = 'none';
      }
      setShowIntro(false);
    }
  }, [showIntro, setShowIntro, promotionBannerWrapRef, introBackgroundRef]);

  return (
    <div ref={introVisualRef} className={styles['intro-visual']}>
      {introData.type === 'video' && (
        <div className={styles['video-wrap']}>
          <Link
            href={introData.link}
            target={introData.isNewTab ? '_blank' : '_self'}
          >
            <video autoPlay muted playsInline onEnded={onEndedVideo}>
              <source src={introData.src} type="video/webm" />
            </video>
          </Link>
        </div>
      )}
      {introData.type === 'image' && (
        <div className={styles['img-wrap']}>
          <Link
            href={introData.link}
            target={introData.isNewTab ? '_blank' : '_self'}
          >
            <Image
              priority
              src={introData.src}
              alt="intro"
              width={2880}
              height={1620}
            />
          </Link>
        </div>
      )}
      <div className={styles['intro-text']}>
        자연과 사람을 잇는
        <div className={styles.mark}>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </div>
        스노우피크
      </div>
      <div className={styles['intro-logo']}>
        <Image src="/img/main/logo.webp" alt="logo" width={378} height={208} />
      </div>
      <div className="visible-pc">
        <button
          type="button"
          className={styles['skip-btn']}
          onClick={onClickSkipBtn}
        >
          Skip
        </button>
      </div>
      <div className="visible-mob">
        <div className={styles.scrollIndicator}></div>
      </div>
    </div>
  );
};

export default IntroVisual;
