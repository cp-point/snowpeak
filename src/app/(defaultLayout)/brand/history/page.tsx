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
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

gsap.registerPlugin(ScrollTrigger);

const HistoryPage = () => {
  const isPc = useBreakpoint('pc');
  const bg2Ref = useRef<HTMLImageElement>(null);
  const bg3Ref = useRef<HTMLImageElement>(null);
  const bg1Ref = useRef<HTMLImageElement>(null);
  const section01Ref = useRef<HTMLElement>(null);
  const section01StickyContainerRef = useRef<HTMLDivElement>(null);
  const section01ContentRef = useRef<HTMLDivElement>(null);
  const section01DimRef = useRef<HTMLDivElement>(null);
  const section02Text01Ref = useRef<HTMLParagraphElement>(null);
  const section02Text02Ref = useRef<HTMLParagraphElement>(null);
  const section03Ref = useRef<HTMLElement>(null);
  const section03ContentRef = useRef<HTMLDivElement>(null);
  const section03Text01Ref = useRef<HTMLHeadingElement>(null);
  const section03Text02Ref = useRef<HTMLParagraphElement>(null);
  const section03FlowRef = useRef<HTMLDivElement>(null);
  const section03DimRef = useRef<HTMLDivElement>(null);
  const section04Text01Ref = useRef<HTMLParagraphElement>(null);
  const section04Text02Ref = useRef<HTMLParagraphElement>(null);
  const section04Img01Ref = useRef<HTMLImageElement>(null);
  const section05Ref = useRef<HTMLElement>(null);
  const section05ContentRef = useRef<HTMLDivElement>(null);
  const section05DimRef = useRef<HTMLDivElement>(null);
  const section05Text01Ref = useRef<HTMLParagraphElement>(null);
  const section06Text01Ref = useRef<HTMLParagraphElement>(null);
  const section06Text02Ref = useRef<HTMLParagraphElement>(null);
  const section06Text03Ref = useRef<HTMLParagraphElement>(null);
  const section06Img01Ref = useRef<HTMLImageElement>(null);
  const section07Text01Ref = useRef<HTMLParagraphElement>(null);
  const section07Text02Ref = useRef<HTMLParagraphElement>(null);

  const fixedBgItems = [
    {
      bgRef: bg1Ref,
      startRef: section01Ref,
    },
    {
      bgRef: bg2Ref,
      startRef: section03Ref,
    },
    {
      bgRef: bg3Ref,
      startRef: section05Ref,
    },
  ];
  const textMotionItems = [
    section01ContentRef,
    section02Text01Ref,
    section02Text02Ref,
    section03Text01Ref,
    section03Text02Ref,
    section04Text01Ref,
    section04Text02Ref,
    section05Text01Ref,
    section06Text01Ref,
    section06Text02Ref,
    section06Text03Ref,
    section07Text01Ref,
    section07Text02Ref,
  ];
  const scaleMotionItems = [section04Img01Ref, section06Img01Ref];

  useControlFixedBg({
    items: fixedBgItems,
  });
  useTextMotion({
    items: textMotionItems,
  });
  useScaleMotion({
    items: scaleMotionItems,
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
            trigger: section01Ref.current,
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

        const section02Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section03Ref.current,
            start: 'top top',
            end: '+=500%',
            scrub: true,
            pin: true,
            anticipatePin: 1,
            toggleActions: 'play none none none',
          },
        });

        const section02FlowContentHeight =
          section03FlowRef.current?.clientHeight;

        section02Timeline
          .to(section03DimRef.current, { opacity: 1, duration: 1 })
          .fromTo(
            section03ContentRef.current,
            { y: '100vh' },
            { y: '0', duration: 1 },
            '<0.2',
          )
          .fromTo(
            section03FlowRef.current,
            {
              y: '100vh',
            },
            {
              y: `-${String(section02FlowContentHeight)}px`,
              duration: 5,
            },
          );

        const section03Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section05Ref.current,
            start: 'top top',
            end: '+=150%',
            scrub: true,
            pin: true,
            anticipatePin: 1,
            toggleActions: 'play none none none',
          },
        });

        section03Timeline
          .to(section05DimRef.current, { opacity: 1 })
          .fromTo(
            section05ContentRef.current,
            { y: '100vh' },
            { y: '0', duration: 1 },
            '<0.2',
          );
      });
    } else {
      moCtx = gsap.context(() => {
        const section01Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section01Ref.current,
            start: 'top top',
            end: '+=200%',
            scrub: true,
          },
        });

        section01Timeline.to(section01DimRef.current, {
          opacity: 1,
          duration: 1,
        });

        const section03Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section03Ref.current,
            start: 'top top',
            end: '+=200%',
            scrub: true,
          },
        });

        section03Timeline.to(section03DimRef.current, {
          opacity: 1,
          duration: 1,
        });

        const section05Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section05Ref.current,
            start: 'top top',
            end: '+=200%',
            scrub: true,
          },
        });

        section05Timeline.to(section05DimRef.current, {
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
              id: '걸어온 길',
              label: '걸어온 길',
              href: '/brand/history',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="100vw">
        <div className={styles['fixed-container']}>
          <Image
            src={
              isPc
                ? '/img/brand/history/bg-1-pc.webp'
                : '/img/brand/history/bg-1.webp'
            }
            fill
            sizes="100vw"
            priority
            alt="fixed bg 1"
            ref={bg1Ref}
          />
          <Image
            src={
              isPc
                ? '/img/brand/history/bg-2-pc.webp'
                : '/img/brand/history/bg-2.webp'
            }
            fill
            sizes="100vw"
            alt="fixed bg 2"
            ref={bg2Ref}
          />
          <Image
            src={
              isPc
                ? '/img/brand/history/bg-3-pc.webp'
                : '/img/brand/history/bg-3.webp'
            }
            fill
            sizes="100vw"
            alt="fixed bg 3"
            ref={bg3Ref}
          />
        </div>

        <h2 className={`${styles.title} visible-pc`}>걸어온 길</h2>

        <section className={styles.section01} ref={section01Ref}>
          <div
            className={styles['sticky-container']}
            ref={section01StickyContainerRef}
          >
            <div className={styles['sticky-content']} ref={section01ContentRef}>
              <h3>스노우피크의 시작</h3>
              <p>
                1958년, 스노우피크는 일본 니가타 현에서 야마이 유키오에 의해
                설립되었습니다.
                <br />
                제2차 세계대전 후 고향으로 돌아온 그는 험준하기로 유명한
                타니카와다케산을 오르며&nbsp;
                <br className="visible-pc" />
                자연 속에서 위안을 찾고, 순수한 활력을 얻었습니다.
                <br />
                <br />
                그는 일기장에 이런 말을 남겼습니다.
              </p>
            </div>
          </div>
          <div className={styles.dim} ref={section01DimRef}></div>
        </section>

        <section className={styles.section02}>
          <h3 className="hide">창립 배경</h3>
          <p className={styles['section02-text01']} ref={section02Text01Ref}>
            “우리는 하나의 로프로 서로의 삶을 연결한다.
            <br />
            그것은 아름다운 믿음이다.
            <br />
            만약 이 감정을 사회를 위해 쓸 수 있다면,
            <br />
            세상의 모든 악은 사라질 것이다.”
          </p>
          <div className={styles['section02-bg']}></div>
          <p className={styles['section02-text02']} ref={section02Text02Ref}>
            당시 시중의 등산 장비에 불만을 느낀 그는 고향 츠바메산조의 금속
            장인들과 함께&nbsp;
            <br className="visible-pc" />
            직접 등산 장비를 만들기 시작했고, 이를 바탕으로 스노우피크를
            창립했습니다.
            <br />
            오늘날까지도 니가타 현의 극적인 자연 경관은 스노우피크 제품에 깊은
            영감을 주며,&nbsp;
            <br className="visible-pc" />
            글로벌 본사가 자리한 중심지로 남아 있습니다.
          </p>
        </section>

        <section className={styles.section03} ref={section03Ref}>
          <div className={styles['sticky-container']} ref={section03ContentRef}>
            <div className={styles['sticky-content']}>
              <h3 ref={section03Text01Ref}>새로운 길 위에서의 전환</h3>
              <p ref={section03Text02Ref}>
                이후 스노우피크가 성공적으로 사업을 확장하는 동안, 그의 아들
                야마이 토오루는&nbsp;
                <br className="visible-pc" /> 대학 졸업 후 도쿄의 대형
                금융회사에서 일하기 시작했습니다.
                <br />
                그러나 현대 도시의 갇힌 듯한 생활에 깊은 회의를 느낀 그는 결국
                직장을 그만두고&nbsp;
                <br className="visible-pc" /> 스노우피크에 합류하여 자연 속에서
                회복의 시간을 가졌습니다.
              </p>
            </div>
          </div>
          <div
            className={styles['section03-flow-container']}
            ref={section03FlowRef}
          >
            <Image
              src={
                isPc
                  ? '/img/brand/history/flow-1-pc.webp'
                  : '/img/brand/history/flow-1.webp'
              }
              alt="flow img 1"
              width={isPc ? 358 : 268}
              height={isPc ? 361 : 300}
              className={styles['section03-flow-img01']}
            />
            <Image
              src={
                isPc
                  ? '/img/brand/history/flow-2-pc.webp'
                  : '/img/brand/history/flow-2.webp'
              }
              alt="flow img 2"
              width={isPc ? 477 : 260}
              height={isPc ? 330 : 274}
              className={styles['section03-flow-img02']}
            />
            <Image
              src={
                isPc
                  ? '/img/brand/history/flow-3-pc.webp'
                  : '/img/brand/history/flow-3.webp'
              }
              alt="flow img 3"
              width={isPc ? 353 : 294}
              height={isPc ? 400 : 330}
              className={styles['section03-flow-img03']}
            />
            <Image
              src={
                isPc
                  ? '/img/brand/history/flow-4-pc.webp'
                  : '/img/brand/history/flow-4.webp'
              }
              alt="flow img 4"
              width={isPc ? 358 : 262}
              height={isPc ? 361 : 276}
              className={styles['section03-flow-img04']}
            />
          </div>
          <div className={styles.dim} ref={section03DimRef}></div>
        </section>

        <section className={styles.section04}>
          <h3 className="hide">깨달음의 순간</h3>
          <p className={styles['section04-text01']} ref={section04Text01Ref}>
            토오루는 도쿄에서의 불만족과 단절감에서 벗어나 캠핑이
            <br />
            주는 회복을 온몸으로 실감했습니다.
          </p>
          <div className={styles['section04-img-box']}>
            <Image
              src={
                isPc
                  ? '/img/brand/history/content-2-pc.webp'
                  : '/img/brand/history/content-2.webp'
              }
              alt="section04 img content"
              width={isPc ? 700 : 580}
              height={isPc ? 800 : 662}
              ref={section04Img01Ref}
            />
          </div>
          <p className={styles['section04-text02']} ref={section04Text02Ref}>
            “나는 친구들과 캠핑을 즐기기 위해 캠핑 브랜드를 시작했지만,
            <br />그 과정에서 우리가 인간성을 회복하고 있음을 깨달았습니다.”
          </p>
        </section>

        <section className={styles.section05} ref={section05Ref}>
          <h3 className="hide">오토 캠핑 브랜드로의 재정비</h3>
          <div className={styles['sticky-container']} ref={section05ContentRef}>
            <div className={styles['sticky-content']}>
              <p ref={section05Text01Ref}>
                토오루는 자신만의 깨달음으로 그치지 않고, 대학 시절 떠났던 미국
                서부 여행에서의 영감을 바탕으로 스노우피크를 오토 캠핑 브랜드로
                재정비합니다.
                <br /> 그는 어메니티 돔 텐트, 멀티 키친 스탠드(IGT 전신), 타키비
                파이어 & 그릴 등 스노우피크의 대표 기어를 개발하며 브랜드를
                성장시켰습니다.
                <br />
                <br /> 그렇게 언제까지나 계속될 것 같던 상승세는 1990년대 중반,
                캠핑 수요가 줄면서 큰 타격을 입게 됩니다. 그러던 중, 당시 젊은
                두 직원의 의견으로 유저의 진심을 듣는 ‘스노우피크 웨이’를
                시작하였고, 이는 스노우피크의 중요한 전환점이 되었습니다.
                <br />
                토오루는 스노우피크 웨이에서 받은 유저 피드백을 바탕으로 회사
                전체를 과감히 재편하며 진정한 커뮤니티 브랜드로 발을
                내디뎠습니다.
              </p>
            </div>
          </div>
          <div className={styles.dim} ref={section05DimRef}></div>
        </section>

        <section className={styles.section06}>
          <h3 className="hide">스노우피크의 글로벌화</h3>
          <p className={styles['section06-text01']} ref={section06Text01Ref}>
            시간이 흘러 2014년에는 그의 딸 리사가 합류해 도시와 자연의 경계를
            허무는&nbsp;
            <br className="visible-pc" />
            기능성 아웃도어 의류 라인을 런칭했습니다. 의복과 자연, 의복과 지역을
            연결하는&nbsp;
            <br className="visible-pc" />
            그녀의 영감이 담긴 의류는 지금까지도 매 시즌 큰 인기를 얻고
            있습니다.
          </p>
          <div className={styles['section06-bg']}></div>
          <p className={styles['section06-text02']} ref={section06Text02Ref}>
            노아소비(Noasobi, 野あそび) 정신과&nbsp;
            <br className="visible-pc" /> 스노우피크 글로벌화
          </p>
          <p className={styles['section06-text03']} ref={section06Text03Ref}>
            스노우피크는 2009년 한국 지사 설립을 시작으로 미국, 영국, 대만, 중국
            등지에 진출하며 글로벌 브랜드로 자리매김했습니다.
            <br /> 노아소비 정신에 각국의 정서를 반영한 캠핑 문화를
            선도하며,&nbsp;
            <br className="visible-pc" />
            직영 매장과 캠프필드를 통해 독보적인 아웃도어 경험을 제공하고
            있습니다. <br />
            앞으로도 스노우피크는 유의식주동 카테고리에 따라 다채로운 사업을
            전개하며 <br className="visible-pc" />
            자연과 자연, 사람과 사람을 연결하고 ‘자연 속에서의 인간성 회복’을{' '}
            <br className="visible-pc" />전 세계에 전하겠습니다.
          </p>
          <div className={styles['section06-img-box']}>
            <Image
              src={
                isPc
                  ? '/img/brand/history/content-4-pc.webp'
                  : '/img/brand/history/content-4.webp'
              }
              alt="section06 img content"
              width={isPc ? 700 : 580}
              height={isPc ? 800 : 663}
              ref={section06Img01Ref}
            />
          </div>
        </section>

        <section className={styles.section07}>
          <h3 className="hide">스노우피크가 제안하는 라이프스타일</h3>
          <p className={styles['section07-text01']} ref={section07Text01Ref}>
            “Snow Peak’s proposed lifestyle is a recovery of our humanity
            through nature.”
          </p>
          <p className={styles['section07-text02']} ref={section07Text02Ref}>
            스노우피크가 제안하는 라이프스타일,&nbsp;
            <br className="visible-mob" />
            그것은 ‘자연 속에서의 인간성 회복’입니다.
          </p>
        </section>
      </MainContainer>
    </Main>
  );
};

export default HistoryPage;
