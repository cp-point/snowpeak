import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';

import styles from './ProductsCycle.module.scss';

const ProductsCycle = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const introBgRef = useRef<HTMLImageElement>(null);
  const sectionIntroRef = useRef<HTMLDivElement>(null);
  const introContent01Ref = useRef<HTMLDivElement>(null);
  const introContent02Ref = useRef<HTMLDivElement>(null);
  const introContent01Text01Ref = useRef<HTMLDivElement>(null);
  const introContent01Text02Ref = useRef<HTMLDivElement>(null);
  const introContent02TextRef = useRef<HTMLDivElement>(null);
  const introDimRef = useRef<HTMLDivElement>(null);
  const headquartersText01Ref = useRef<HTMLParagraphElement>(null);
  const headquartersText02Ref = useRef<HTMLParagraphElement>(null);
  const headquartersText03Ref = useRef<HTMLParagraphElement>(null);
  const sectionMindRef = useRef<HTMLElement>(null);
  const mindFlowContainerRef = useRef<HTMLDivElement>(null);
  const mindStickyContainerRef = useRef<HTMLDivElement>(null);
  const mindContentRef = useRef<HTMLParagraphElement>(null);
  const mindContentText01Ref = useRef<HTMLParagraphElement>(null);
  const mindContentText02Ref = useRef<HTMLParagraphElement>(null);
  const mindDimRef = useRef<HTMLDivElement>(null);
  const bg2Ref = useRef<HTMLImageElement>(null);
  const bg3Ref = useRef<HTMLImageElement>(null);
  const sectionHighlightRef = useRef<HTMLElement>(null);
  const highlightStickyContainerRef = useRef<HTMLDivElement>(null);
  const highlightDimRef = useRef<HTMLDivElement>(null);
  const highlightContentRef = useRef<HTMLDivElement>(null);
  const spaceContentRef = useRef<HTMLDivElement>(null);
  const spaceImgRef = useRef<HTMLImageElement>(null);

  const fixedBgItems = [
    {
      bgRef: introBgRef,
      startRef: sectionIntroRef,
    },
    {
      bgRef: bg2Ref,
      startRef: sectionMindRef,
    },
    {
      bgRef: bg3Ref,
      startRef: sectionHighlightRef,
    },
  ];

  const textMotionItems = [
    introContent01Text01Ref,
    introContent01Text02Ref,
    introContent02TextRef,
    headquartersText01Ref,
    headquartersText02Ref,
    headquartersText03Ref,
    spaceContentRef,
    mindContentText01Ref,
    mindContentText02Ref,
    highlightContentRef,
  ];

  const imgMotionItems = [spaceImgRef];

  useControlFixedBg({
    items: fixedBgItems,
  });
  useTextMotion({
    items: textMotionItems,
  });

  useScaleMotion({
    items: imgMotionItems,
  });

  useEffect(() => {
    const handleResize = () => {
      gsap.delayedCall(0.1, () => {
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener('resize', handleResize);

    const commonCtx = gsap.context(() => {
      gsap.timeline().fromTo(
        containerRef.current,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 2,
          ease: 'power2.out',
        },
      );

      const introTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionIntroRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: true,
          pin: true,
          anticipatePin: 1,
          toggleActions: 'play none none none',
        },
      });

      introTimeline
        .to(introContent01Ref.current, {
          y: '-100vh',
          ease: 'none',
        })
        .to(introDimRef.current, { opacity: 1, duration: 1 }, '<')
        .to(
          introContent02Ref.current,
          {
            y: '-100vh',
            ease: 'none',
          },
          '<',
        );

      const mindSectionTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionMindRef.current,
          start: 'top top',
          end: '+=500%',
          scrub: true,
          pin: true,
          anticipatePin: 1,
          toggleActions: 'play none none none',
        },
      });

      const flowContentHeight = mindFlowContainerRef.current?.clientHeight;

      mindSectionTimeline
        .to(mindDimRef.current, { opacity: 1, duration: 1 })
        .fromTo(
          mindStickyContainerRef.current,
          { y: '100vh' },
          { y: '0', duration: 1 },
          '<0.2',
        )
        .fromTo(
          mindFlowContainerRef.current,
          {
            y: '100vh',
          },
          {
            y: `-${String(flowContentHeight)}px`,
            duration: 5,
          },
        );

      const sectionHighlightTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionHighlightRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: true,
          pin: true,
          anticipatePin: 1,
          toggleActions: 'play none none none',
        },
      });

      sectionHighlightTimeline
        .to(highlightDimRef.current, { opacity: 1 })
        .fromTo(
          highlightStickyContainerRef.current,
          { y: '100vh' },
          { y: '0', duration: 1 },
          '<0.2',
        );
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      commonCtx.revert();
    };
  }, []);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles['fixed-container']}>
        <Image
          src={'/img/brand/products/cycle/cycle-bg-1-pc.webp'}
          alt="fixed bg 1"
          fill
          sizes="100vw"
          ref={introBgRef}
          priority
        />
        <Image
          src={'/img/brand/products/cycle/cycle-bg-2-pc.webp'}
          alt="fixed bg 2"
          fill
          sizes="100vw"
          ref={bg2Ref}
        />
        <Image
          src={'/img/brand/products/cycle/cycle-bg-3-pc.webp'}
          alt="fixed bg 3"
          fill
          sizes="100vw"
          ref={bg3Ref}
        />
      </div>

      <section className={styles['section-intro']} ref={sectionIntroRef}>
        <h3 className="hide">Snow Peak Cycle</h3>
        <div className={styles['intro-content01']} ref={introContent01Ref}>
          <div
            className={styles['intro-content01-text01']}
            ref={introContent01Text01Ref}
          >
            스노우피크는 유대의 순환,
            <br />즉 「Snow Peak Cycle」로 이루어져 있습니다.
          </div>
          <div
            className={styles['intro-content01-text02']}
            ref={introContent01Text02Ref}
          >
            스스로 사용하고 싶다고 느끼는 도구를 디자인하는 개발자,
            <br />
            이를 현실로 만들어내는 츠바메산조의 장인들.
            <br />
            완성된 도구에 열정을 담아 전달하는 매장 직원들,
            <br />
            제품을 바로 실현할 수 있는 필드, 그리고 수리를 전문으로 하는
            애프터서비스.
            <br />
            <br />
            매년 전국에서 열리는 캠핑 이벤트에는 개발자가 직접 참여하여,
            <br />
            사용자들로부터 제품 사용에 대한 피드백을 직접 받습니다.
            <br />이 소중한 목소리는 새로운 제품 개발에 반영되어
            <br />
            스노우피크의 기어를 더욱 발전시켜 나갑니다.
          </div>
        </div>

        <div className={styles['intro-content02']} ref={introContent02Ref}>
          <div className={styles['intro-content02-img-box']}>
            <Image
              src={'/img/brand/products/cycle/cycle-intro-1-pc.webp'}
              alt="스노우피크 경험"
              width={1267}
              height={937}
            />
          </div>
        </div>

        <div className={styles.dim} ref={introDimRef}></div>
      </section>

      <section className={styles['section-headquarters']}>
        <h3 className="hide">Headquarters</h3>
        <p
          className={styles['headquarters-text01']}
          ref={headquartersText01Ref}
        >
          유대의 순환을 시각화한 거점,
          <br />
          Snow Peak HEADQUARTERS
        </p>
        <p
          className={styles['headquarters-text02']}
          ref={headquartersText02Ref}
        >
          2011년, 스노우피크의 유대의 순환을 시각적으로 구현한 거점이 바로 Snow
          Peak HEADQUARTERS입니다. 드넓은 캠프필드 한가운데 위치하며, 밤낮으로
          제품 개발과 검증이 이루어져 혁신적인 아이템이 탄생하는 장소입니다.
          <br />
          <br />
          본사 건물 내부에는 캠핑장을 한눈에 내려다볼 수 있는 대표실, 시제품을
          테스트할 수 있는 중정, 자연광이 가득 들어오는 밝은 사무실, 그리고 모든
          제품을 직접 체험할 수 있는 매장이 있습니다.
        </p>
        <div className={styles['headquarters-bg']}></div>
        <p
          className={styles['headquarters-text03']}
          ref={headquartersText03Ref}
        >
          본사를 방문한 고객들은 회사를 둘러볼 수 있는 견학 프로그램을 통해
          <br />
          오피스를 경험할 수 있고, 직원들은 캠프필드에 설치된 텐트를 바라보며
          <br />
          업무를 진행합니다.
          <br />
          <br />
          마치 모닥불 앞에 둘러앉은 것처럼, 스노우피크와 고객, 그리고 이 과정에
          참여하는 모든 사람들 사이에는 경계가 없습니다.
          <br />
          모두가 하나의 원으로 이어지는 공간이 바로 이곳 HEADQUARTERS입니다.
        </p>
      </section>

      <section className={styles['section-mind']} ref={sectionMindRef}>
        <h3 className="hide">
          스노우피크에는 여러분과 함께한 보물 같은 추억들이 가득합니다.
        </h3>
        <div
          className={styles['mind-sticky-container']}
          ref={mindStickyContainerRef}
        >
          <div className={styles['mind-content']} ref={mindContentRef}>
            <p
              className={styles['mind-content-text01']}
              ref={mindContentText01Ref}
            >
              그날의 추억.
              <br />
              잊을 수 없는 자연에서의 기억.
            </p>
            <p
              className={styles['mind-content-text02']}
              ref={mindContentText02Ref}
            >
              스노우피크는 유대의 순환을 이어온 지 60년이 넘었습니다. 이 긴 세월
              동안,
              <br />
              우리 스노우피크에는 여러분과 함께한 보물 같은 추억들이 가득합니다.
              <br />
              <br />
              많은 사람들의 삶에서 잊을 수 없는 자연에서의 기억. 세상에는 우리가
              알지 못하는 멋진 추억들로 가득할 것입니다. 그 소중한 기억들을 모아
              누군가에게 전할 수 있다면 얼마나 좋을까요.
            </p>
          </div>
        </div>
        <div
          className={styles['mind-flow-container']}
          ref={mindFlowContainerRef}
        >
          <Image
            src={'/img/brand/products/cycle/cycle-mind-1-pc.webp'}
            alt="flow img 1"
            width={317}
            height={356}
            className={styles['mind-flow-img01']}
          />
          <Image
            src={'/img/brand/products/cycle/cycle-mind-2-pc.webp'}
            alt="flow img 2"
            width={309}
            height={325}
            className={styles['mind-flow-img02']}
          />
          <Image
            src={'/img/brand/products/cycle/cycle-mind-3-pc.webp'}
            alt="flow img 3"
            width={348}
            height={393}
            className={styles['mind-flow-img03']}
          />
          <Image
            src={'/img/brand/products/cycle/cycle-mind-4-pc.webp'}
            alt="flow img 4"
            width={309}
            height={325}
            className={styles['mind-flow-img04']}
          />
        </div>
        <div className={styles.dim} ref={mindDimRef}></div>
      </section>

      <section className={styles['section-space']}>
        <h3 className="hide">
          본사 내부의 유대의 기억을 시각화한 공간을 만들다.
        </h3>
        <div className={styles['space-content']} ref={spaceContentRef}>
          그래서 우리는
          <br />
          본사 내부에 도구에 새겨진 유대의 기억을 시각화한 공간을 만들기로
          했습니다.
          <br />
          여러분의 자연에서의 기억이 더 가까운 존재가 될 수 있도록 말입니다.
        </div>
        <div className={styles['space-img-box']}>
          <Image
            src={'/img/brand/products/cycle/cycle-space-1-pc.webp'}
            alt="space img 1"
            width={700}
            height={800}
            ref={spaceImgRef}
          />
        </div>
      </section>

      <section
        className={styles['section-highlight']}
        ref={sectionHighlightRef}
      >
        <div
          className={styles['highlight-sticky-container']}
          ref={highlightStickyContainerRef}
        >
          <div
            className={styles['highlight-sticky-content']}
            ref={highlightContentRef}
          >
            <h3 className={styles['highlight-sticky-content-title']}>
              60년의 세월을 시각화한 공간,
              <br />
              Snow Peak MUSEUM
            </h3>
            <p className={styles['highlight-sticky-content-text']}>
              스노우피크의 기어들은 우리에게 자연 속 풍요로운 시간을 선사합니다.
              <br />
              소중한 사람과 함께 협력하며 추억을 쌓고, 모닥불 앞에 둘러앉아
              <br />
              평소 나누지 못했던 이야기를 하며 더욱 가까워집니다.
              <br />
              <br />
              이처럼 캠퍼들의 유대와 삶의 가치를 시각화한 공간이
              <br />
              바로 유저 여러분과 함께 만들어낸 스노우피크 뮤지엄입니다.
              <br />
              유저분들로부터 기증 받은 약 200점의 제품과 함께 지난날의 추억을
              전시하고 있습니다.
            </p>
            <Anchor
              color="gray"
              size="large"
              href="https://www.snowpeak.co.jp/sp/museum/"
              target="_blank"
              className={styles['highlight-sticky-content-btn']}
            >
              뮤지엄 상세 정보 보기
            </Anchor>
          </div>
        </div>
        <div className={styles.dim} ref={highlightDimRef}></div>
      </section>
    </div>
  );
};

export default ProductsCycle;
