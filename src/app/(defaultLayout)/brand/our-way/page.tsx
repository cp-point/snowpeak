'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

gsap.registerPlugin(ScrollTrigger);

const OurWayPage = () => {
  const isPc = useBreakpoint('pc');
  const bg1Ref = useRef<HTMLImageElement>(null);
  const sectionIntroRef = useRef<HTMLElement>(null);
  const introStickyContainerRef = useRef<HTMLDivElement>(null);
  const section01DimRef = useRef<HTMLDivElement>(null);
  const introContentRef = useRef<HTMLDivElement>(null);

  const fixedBgItems = [
    {
      bgRef: bg1Ref,
      startRef: sectionIntroRef,
    },
  ];
  const textMotionItems = [introContentRef];

  useControlFixedBg({
    items: fixedBgItems,
  });
  useTextMotion({
    items: textMotionItems,
  });

  useEffect(() => {
    const handleResize = () => {
      gsap.delayedCall(0.1, () => {
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    let pcCtx: gsap.Context | null;
    let moCtx: gsap.Context | null;

    if (isPc) {
      pcCtx = gsap.context(() => {
        const section01Timeline01 = gsap.timeline({
          scrollTrigger: {
            trigger: sectionIntroRef.current,
            start: 'top top',
            end: '+=120%',
            scrub: true,
            pin: true,
            anticipatePin: 1,
            toggleActions: 'play none reverse none',
          },
        });

        section01Timeline01.to(
          section01DimRef.current,
          { opacity: 1, duration: 1 },
          '<',
        );
      });
    } else {
      moCtx = gsap.context(() => {
        const section01Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionIntroRef.current,
            start: 'top top',
            end: '+=200%',
            scrub: true,
          },
        });

        section01Timeline.to(section01DimRef.current, {
          opacity: 1,
          duration: 1,
        });
      });
    }

    return () => {
      if (pcCtx) pcCtx.revert();
      if (moCtx) moCtx.revert();
    };
  }, [isPc]);

  return (
    <Main className={styles.main}>
      <TopArea>
        <TopAreaBreadcrumb
          className={styles.breadcrumb}
          data={[
            {
              id: 'Home',
              label: 'Home',
              href: '/',
            },
            {
              id: 'Brand',
              label: 'Brand',
              href: '/brand',
            },
            {
              id: '우리가 걷는 길',
              label: '우리가 걷는 길',
              href: '/brand/our-way',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="100vw">
        <div className={styles['fixed-container']}>
          <Image
            src={
              isPc
                ? '/img/brand/ourway/ourway-bg-1-pc.webp'
                : '/img/brand/ourway/ourway-bg-1.webp'
            }
            fill
            sizes="100vw"
            priority
            alt="fixed bg 1"
            ref={bg1Ref}
          />
        </div>

        <h2 className={`${styles.title} visible-pc`}>우리가 걷는 길</h2>

        <section className={styles['section-intro']} ref={sectionIntroRef}>
          <div
            className={styles['sticky-container']}
            ref={introStickyContainerRef}
          >
            <div className={styles['intro-content']} ref={introContentRef}>
              <h3 className={styles['intro-text01']}>Mission Statement</h3>
              <p className={styles['intro-text02']}>The Snow Peak Way</p>
              <p className={styles['intro-text03']}>
                우리 스노우피크는 개개인의 주체성이 가장 중요함을
                자각하고,&nbsp;
                <br className="visible-pc" />
                같은 목표를 공유하며 진정한 신뢰를 바탕으로 힘을 합쳐&nbsp;
                <br className="visible-pc" />
                자연을 지향하는 라이프 밸류를 제안하고 실현하는 글로벌 리더가 될
                것입니다.
                <br />
                <br />
                우리는 항상 진화하고 혁신하며 시대의 흐름을 바꾸어 나가겠습니다.
                <br />
                <br />
                우리는 스스로 유저의 입장임을 잊지 않고&nbsp;
                <br className="visible-pc" />
                서로가 감동할 수 있는 체험 가치를 제공하겠습니다.
                <br />
                <br />
                우리는 지구상의 모든 것에 좋은 영향을 끼칠 것입니다.
              </p>
            </div>
          </div>
          <div className={styles.dim} ref={section01DimRef}></div>
        </section>
        <div className={styles['section-padding']}></div>
      </MainContainer>
    </Main>
  );
};

export default OurWayPage;
