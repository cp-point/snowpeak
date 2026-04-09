'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';

import styles from './ProductsQuality.module.scss';

export const ProductsQuality = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const startBgRef = useRef<HTMLImageElement>(null);
  const mindBgRef = useRef<HTMLImageElement>(null);
  const introBgRef = useRef<HTMLImageElement>(null);
  const sectionIntroRef = useRef<HTMLElement>(null);
  const introStickyContentRef = useRef<HTMLDivElement>(null);
  const introDimRef = useRef<HTMLDivElement>(null);
  const introContent01Text01Ref = useRef<HTMLDivElement>(null);
  const headquartersText01Ref = useRef<HTMLDivElement>(null);
  const headquartersText02Ref = useRef<HTMLDivElement>(null);
  const sectionStartRef = useRef<HTMLElement>(null);
  const startStickyContainerRef = useRef<HTMLDivElement>(null);
  const startContent01Text01Ref = useRef<HTMLParagraphElement>(null);
  const startDimRef = useRef<HTMLDivElement>(null);
  const founderContent01ImgRef = useRef<HTMLImageElement>(null);
  const founderContent01Text01Ref = useRef<HTMLParagraphElement>(null);
  const sectionMindRef = useRef<HTMLElement>(null);
  const mindStickyContainerRef = useRef<HTMLDivElement>(null);
  const mindContentRef = useRef<HTMLParagraphElement>(null);
  const mindFlowContainerRef = useRef<HTMLDivElement>(null);
  const mindDimRef = useRef<HTMLDivElement>(null);
  const philosophyContent01RightText01Ref = useRef<HTMLSpanElement>(null);
  const philosophyContent01RightText02Ref = useRef<HTMLSpanElement>(null);
  const philosophyContent01RightText03Ref = useRef<HTMLSpanElement>(null);
  const highlightContentRef = useRef<HTMLDivElement>(null);
  const philosophyContent01LeftImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent01RightImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent02ImgRef = useRef<HTMLImageElement>(null);
  const rulesContentRef = useRef<HTMLDivElement>(null);
  const sectionDevRef = useRef<HTMLElement>(null);
  const devStickyContainerRef = useRef<HTMLDivElement>(null);
  const devBgRef = useRef<HTMLImageElement>(null);
  const devDimRef = useRef<HTMLDivElement>(null);
  const devContentRef = useRef<HTMLDivElement>(null);
  const devContentTextBoxRef = useRef<HTMLDivElement>(null);

  const fixedBgItems = [
    {
      bgRef: introBgRef,
      startRef: sectionIntroRef,
    },
    {
      bgRef: startBgRef,
      startRef: sectionStartRef,
    },
    {
      bgRef: mindBgRef,
      startRef: sectionMindRef,
    },
    {
      bgRef: devBgRef,
      startRef: sectionDevRef,
    },
  ];
  const textMotionItems = [
    introContent01Text01Ref,
    headquartersText01Ref,
    headquartersText02Ref,
    startContent01Text01Ref,
    founderContent01Text01Ref,
    highlightContentRef,
    philosophyContent01RightText01Ref,
    philosophyContent01RightText02Ref,
    philosophyContent01RightText03Ref,
    rulesContentRef,
    devContentTextBoxRef,
  ];
  const scaleMotionItems = [
    founderContent01ImgRef,
    philosophyContent01RightImgRef,
    philosophyContent02ImgRef,
    philosophyContent01LeftImgRef,
  ];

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

      const sectionIntroTimeline = gsap.timeline({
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

      sectionIntroTimeline.to(introDimRef.current, { opacity: 1, duration: 1 });

      const sectionStartTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionStartRef.current,
          start: 'top top',
          end: '+=100%',
          scrub: true,
          pin: true,
          anticipatePin: 1,
          toggleActions: 'play none reverse none',
          onLeave: () => {
            ScrollTrigger.refresh();
          },
        },
      });

      sectionStartTimeline
        .fromTo(
          startStickyContainerRef.current,
          { y: '100vh' },
          { y: '0', duration: 1 },
          '<',
        )
        .to(startDimRef.current, { opacity: 1, duration: 1 }, '<');
    });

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

    const sectionDevTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionDevRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        toggleActions: 'play none reverse none',
      },
    });

    sectionDevTimeline.to(devDimRef.current, { opacity: 1, duration: 1 });

    return () => {
      window.removeEventListener('resize', handleResize);
      commonCtx.revert();
    };
  }, []);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles['fixed-container']}>
        <Image
          src="/img/brand/products/quality/quality-bg-1.webp"
          alt="fixed bg 1"
          fill
          sizes="100vw"
          ref={introBgRef}
          priority
        />
        <Image
          src="/img/brand/products/quality/quality-bg-2.webp"
          alt="fixed bg 2"
          fill
          sizes="100vw"
          ref={startBgRef}
        />
        <Image
          src="/img/brand/products/quality/quality-bg-3.webp"
          alt="fixed bg 3"
          fill
          sizes="100vw"
          ref={mindBgRef}
        />
        <Image
          src="/img/brand/products/quality/quality-bg-4.webp"
          alt="fixed bg 4"
          fill
          sizes="100vw"
          ref={devBgRef}
        />
      </div>

      <section className={styles['section-intro']} ref={sectionIntroRef}>
        <div
          className={styles['intro-sticky-container']}
          ref={introStickyContentRef}
        >
          <div className={styles['intro-content01']}>
            <div
              className={styles['intro-content01-text01']}
              ref={introContent01Text01Ref}
            >
              <h3>우리는 시장 조사를 하지 않습니다.</h3>
              <p>
                직원이기 전에, 캠퍼가 되어라.
                <br />
                <br />
                <br />
                세상에 아직 없는 혁신적인 도구를 만들어 내기 위해 가장 중요한
                것은 무엇일까요?
                <br />
                그것은 바로 창의적인 캠퍼가 되는 것입니다.
                <br />
                스노우피크는 자연 속에서 즐길 수 있는 도구를 만들기 위해
                <br />
                시장 조사에 의존하지 않습니다. 우리의 경험과 열정이 최고의
                도구를 탄생시키는
                <br />
                원동력이기 때문입니다.
                <br />
                <br />
                <br />
                책상 위에서 생각해낸 아이디어만으로 실제 제품이 구현되는 일은
                없다고
                <br />
                단언할 수 있습니다. 그래서 스태프들은 다음으로 “원하는 것”을
                찾기 위해,
                <br />
                오늘도 강을 거스르고, 동물들이 지나간 길을 걸으며
                <br />
                기진맥진할 때까지 자연 속에서의 놀이를 이어갑니다.
              </p>
            </div>
          </div>
        </div>
        <div className={styles.dim} ref={introDimRef}></div>
      </section>

      <section className={styles['section-headquarters']}>
        <h3 className="hide">Snow Peak HEADQUARTERS</h3>
        <div
          className={styles['headquarters-text01']}
          ref={headquartersText01Ref}
        >
          <p className={styles['headquarters-text01-text01']}>
            Snow Peak HEADQUARTERS
          </p>
          <p className={styles['headquarters-text01-text02']}>
            니가타현의 호설지대
          </p>
          <p className={styles['headquarters-text01-text03']}>
            스노우피크 본사가 위치한 니가타현,현지 사람들조차 놀랄 만큼 많은
            눈이 내립니다.
            <br />
            새하얀 눈이 두텁게 쌓이면, 스노우피크의 직원들은 쌓인 눈에 감사하는
            마음으로
            <br />한 발 한 발 내딛으며 제품 테스트에 나섭니다.
            <br />
            <br />
            이런 폭설 속에서 캠핑을 하는 사람은 아마 거의 없을지도 모릅니다.
            <br />
            그럴수록 우리는 필드로 나갑니다.
            <br />이 눈을 견딜 수 있는 성능이라면,
            <br />
            어떤 자연과도 당당히 맞설 수 있기 때문입니다.
          </p>
        </div>
        <div className={styles['headquarters-bg']}></div>
        <div
          className={styles['headquarters-text02']}
          ref={headquartersText02Ref}
        >
          <p className={styles['headquarters-text02-text01']}>
            자연은 언제나 인간의 상상을 훌쩍 뛰어 넘습니다.
            <br />
            그래서 더욱 소중하고 아름답습니다.
            <br />
            <br />
            그렇기에 우리는 단 한 치의 타협도 허용하지 않습니다.
            <br />
            <br />
            혹독한 자연 환경 속에서 가설과 검증을 반복하며,
            <br />
            지나칠 정도의 성능을 끊임없이 추구합니다.
            <br />
            이런 제품 제작에 대한 정신은 창업자 야마이 유키오로부터
            <br />
            오늘날까지 이어지고 있습니다.
          </p>
        </div>
      </section>

      <section className={styles['section-start']} ref={sectionStartRef}>
        <h3 className="hide">스노우피크의 역사의 시작</h3>
        <div
          className={styles['start-sticky-container']}
          ref={startStickyContainerRef}
        >
          <div
            className={styles['start-content01']}
            ref={startContent01Text01Ref}
          >
            <p className={styles['start-content01-text01']}>1958</p>
            <p className={styles['start-content01-text02']}>
              스노우피크의 제품은
              <br />
              산을 사랑한 젊은 클라이머의
              <br />
              열정에서 시작되었습니다.
            </p>
            <p className={styles['start-content01-text03']}>
              설산 정상에 오르기 위한 걸음을 내딛도록 돕는 도구 아이젠.
              <br />이 도구에서 스노우피크의 역사는 시작되었습니다.
            </p>
          </div>
        </div>
        <div className={styles.dim} ref={startDimRef}></div>
      </section>

      <section className={styles['section-founder']}>
        <h3 className="hide">제작 정신</h3>
        <div className={styles['founder-content01']}>
          <p
            className={styles['founder-content01-text01']}
            ref={founderContent01Text01Ref}
          >
            창업자의 이름은 야마이 유키오.
            <br />
            그는 험준한 타니카와다케산을 오르며 진정으로 원하는 등산 장비에 대해
            고민했고,
            <br />
            고향 츠바메산조의 장인들과 함께 자신만의 도구를 만들기 시작했습니다.
            <br />
            완성된 도구는 즉시 산에서 사용하며 검증하고, 지속적인 개선을
            거듭했습니다.
            <br />
            <br />
            사용자로서 자신이 진정으로 원하는 것을 직접 만드는 것.
            <br />
            지금까지도 스노우피크에 이어지는 제작 정신은 바로 이 순간에
            시작되었습니다.
          </p>
          <figure>
            <div className={styles['founder-content01-img-box']}>
              <Image
                src="/img/brand/products/quality/quality-founder-1-pc.webp"
                alt="founder img 1"
                fill
                sizes="70rem"
                ref={founderContent01ImgRef}
              />
            </div>
            <figcaption className={styles['founder-content01-text02']}>
              창업자 야마이 유키오, 타니카와다케산에서.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles['section-mind']} ref={sectionMindRef}>
        <h3 className="hide">제품 개발의 핵심</h3>
        <div
          className={styles['mind-sticky-container']}
          ref={mindStickyContainerRef}
        >
          <div className={styles['mind-content']} ref={mindContentRef}>
            <span className={styles['mind-content-text01']}>1998</span>
            <p className={styles['mind-content-text02']}>
              유저의 진심 어린 피드백은
              <br />
              제품 개발의 핵심입니다.
            </p>
            <p className={styles['mind-content-text03']}>
              제품 개발자가 최종 사용자로부터 직접 피드백을 받을 기회는 흔치
              않지만, 스노우피크는 1998년부터 시작된 캠핑 이벤트 「Snow Peak
              Way」를 통해 이를 실현하고 있습니다.
              <br />
              <br />
              “이런 제품을 기다렸어요”라는 말을 들을 때는 보람을 느끼고,
              <br />
              쓴 소리를 들으면 더 나은 제품을 만들어야겠다는 각오를 다지게
              됩니다.
              <br />
              <br />
              현장의 목소리를 직접 듣고 제품에 반영하는 구조는
              <br />
              스노우피크가 사용자 중심의 제품을 지속적으로 만들어가는
              원동력입니다.
            </p>
          </div>
        </div>
        <div
          className={styles['mind-flow-container']}
          ref={mindFlowContainerRef}
        >
          <Image
            src="/img/brand/products/quality/quality-mind-1-pc.webp"
            alt="flow img 1"
            width={317}
            height={356}
            className={styles['mind-flow-img01']}
          />
          <Image
            src="/img/brand/products/quality/quality-mind-2-pc.webp"
            alt="flow img 2"
            width={309}
            height={325}
            className={styles['mind-flow-img02']}
          />
          <Image
            src="/img/brand/products/quality/quality-mind-3-pc.webp"
            alt="flow img 3"
            width={418}
            height={393}
            className={styles['mind-flow-img03']}
          />
        </div>
        <div className={styles.dim} ref={mindDimRef}></div>
      </section>

      <section className={styles['section-philosophy']}>
        <h3 className="hide">제품 제작 철학</h3>
        <div className={styles['philosophy-content01']}>
          <div className={styles['philosophy-content01-left']}>
            <div className={styles['philosophy-content01-left-img-box']}>
              <Image
                src="/img/brand/products/quality/quality-philosophy-1-pc.webp"
                alt="philosophy img 1"
                fill
                sizes="89rem"
                ref={philosophyContent01LeftImgRef}
              />
            </div>
          </div>
          <div className={styles['philosophy-content01-right']}>
            <span
              className={styles['philosophy-content01-right-text01']}
              ref={philosophyContent01RightText01Ref}
            >
              2021
            </span>
            <span
              className={styles['philosophy-content01-right-text02']}
              ref={philosophyContent01RightText02Ref}
            >
              창업자로부터 계승되는
              <br />
              「유저 시점」과 「가설 검증」.{' '}
            </span>
            <span
              className={styles['philosophy-content01-right-text03']}
              ref={philosophyContent01RightText03Ref}
            >
              스노우피크 개발자들에게 계승된 창업자 야마이 유키오의 제품 제작
              철학은
              <br />두 가지로 요약됩니다.
              <br />
              <br />
              첫째, &apos;사용자의 입에서 진정으로 원하는 것을 만드는 것.&apos;
              <br />
              둘째, &apos;가설 ⇆ 검증.&apos;
              <br />
              <br />이 두 가지 철학은 제품 개발은 물론 소재, 생산, 품질 관리까지
              적용되어
              <br />
              오늘날까지 스노우피크 기어들의 근간을 이루고 있습니다.
            </span>

            <div className={styles['philosophy-content01-right-img-box']}>
              <Image
                src="/img/brand/products/quality/quality-philosophy-2-pc.webp"
                alt="philosophy img 2"
                fill
                sizes="48.2rem"
                ref={philosophyContent01RightImgRef}
              />
            </div>
          </div>
        </div>
        <div className={styles['philosophy-content02']}>
          <div className={styles['philosophy-content02-img-box']}>
            <Image
              src="/img/brand/products/quality/quality-philosophy-3-pc.webp"
              alt="philosophy img 3"
              fill
              sizes="70rem"
              ref={philosophyContent02ImgRef}
            />
          </div>
        </div>
      </section>

      <div className={styles['section-highlight']}>
        <div className={styles['highlight-content']} ref={highlightContentRef}>
          <Image
            src="/img/brand/products/quality/quality-highlight-2-pc.webp"
            alt="logo img"
            width={50}
            height={50}
          />
          <span className={styles['highlight-content-text01']}>since 1958</span>
        </div>
      </div>

      <section className={styles['section-rules']}>
        <div className={styles['rules-content']} ref={rulesContentRef}>
          <h3 className={styles['rules-content-title']}>THREE RULES</h3>
          <p className={styles['rules-content-text01']}>
            스노우피크의 3가지 원칙
          </p>
          <ul className={styles['rules-content-list']}>
            <li className={styles['rules-content-item']}>
              <span className={styles['rules-content-item-title']}>
                1. 모방하지 않는다
              </span>
              <span className={styles['rules-content-item-content']}>
                설계에서 가장 중요한 원칙입니다. 타사 제품과 비슷한 것을
                출시하는 건 세상에 변화를 가져오지 못하며, 아웃도어 라이프를
                풍요롭게 만드는 데에도 기여하지 않습니다.
                <br />
                설령 잘 팔릴 것을 알고 있어도, 모방하는 제품이라면 우리에게는
                아무런 가치가 없습니다.
              </span>
            </li>
            <li className={styles['rules-content-item']}>
              <span className={styles['rules-content-item-title']}>
                2. 철저히 집착한다
              </span>
              <span className={styles['rules-content-item-content']}>
                세상에 없던 새로운 아이디어를 찾아 제품 개발을 시작하면, 가능한
                한 다양한 사용 장면을 상상하며 편의성과 내구성을 테스트합니다.
                해당 카테고리에서 최고의 수준이라 할 수 있을 때까지 철저히
                만들어냅니다.이것이 스노우피크의 스타일입니다.
              </span>
            </li>
            <li className={styles['rules-content-item']}>
              <span className={styles['rules-content-item-title']}>
                3. 단순하게 만든다
              </span>
              <span className={styles['rules-content-item-content']}>
                부품 수를 최소화하고, 의미 없는 디자인 요소는 제거합니다. 이를
                통해 불필요한 비용을 절감하고, 무엇보다 안전하고 견고한 제품을
                만들 수 있습니다. 사용성을 철저히 추구하고 군더더기 요소를
                배제한 결과로 독자적인 아름다움을 지닌 제품이 탄생합니다.
              </span>
            </li>
          </ul>
          <p className={styles['rules-content-text02']}>
            우리는 이 세 가지 원칙을 철저히 지키며,
            <br />
            유일무이한 스노우피크다움을 만들어 나갑니다.
          </p>
        </div>
      </section>

      <section className={styles['section-dev']} ref={sectionDevRef}>
        <div
          className={styles['dev-sticky-container']}
          ref={devStickyContainerRef}
        >
          <div className={styles['dev-content']} ref={devContentRef}>
            <div
              className={styles['dev-content-text-box']}
              ref={devContentTextBoxRef}
            >
              <h3 className={styles['dev-content-text01']}>
                Product Development Flow
              </h3>
              <p className={styles['dev-content-text02']}>제품 개발의 흐름</p>
              <p className={styles['dev-content-text03']}>
                몇 번이고 반복되는 ‘가설’과 ‘검증’의 사이클.
              </p>
            </div>

            <Image
              src="/img/brand/products/quality/quality-dev-1-pc.webp"
              alt="dev img 1"
              width={1400}
              height={376}
              className={styles['dev-content-img']}
            />

            <ul className={styles['dev-content-list']}>
              <li className={styles['dev-content-item']}>
                <div className={styles['dev-content-item-text-box']}>
                  <p className={styles['dev-content-item-text01']}>
                    컨셉 정의 + 가설 검증 (디자인)
                    <span
                      className={styles['dev-content-item-circle01']}
                    ></span>
                  </p>
                  <p className={styles['dev-content-item-text02']}>
                    이 제품은 무엇을 위한 것인지, 어떤 사용 목적인지 정의하는
                    것에서 시작됩니다.
                    <br />그 다음, 컨셉을 실현하기 위해 가설을 세워 기능과
                    디자인을 추가합니다.
                    <br />
                    매일 정보를 수집하고 현장 경험을 쌓지 않으면 수준 높은
                    가설을 세울 수 없습니다.
                  </p>
                </div>
                <div className={styles['dev-content-item-img-box']}>
                  <Image
                    src="/img/brand/products/quality/quality-dev-2-pc.webp"
                    alt="dev img 2"
                    fill
                    sizes="59rem"
                  />
                </div>
                <div className={styles['dev-content-item-after']}>
                  <span>가설</span>
                  <Image
                    src="/img/brand/products/quality/quality-dev-icon-pc.webp"
                    alt="dev img 3"
                    width={36}
                    height={80}
                  />
                  <span>검증</span>
                </div>
              </li>
              <li className={styles['dev-content-item']}>
                <div className={styles['dev-content-item-text-box']}>
                  <p className={styles['dev-content-item-text01']}>
                    설계 + 가설 검증 (현장)
                    <span
                      className={styles['dev-content-item-circle02']}
                    ></span>
                  </p>
                  <p className={styles['dev-content-item-text02']}>
                    개발 과정에서 세운 가설을 확인하기 위해 책상 앞 이론이 아닌
                    비바람과 햇빛이 내리쬐는
                    <br />
                    필드에 나가 만족스러운 데이터를 얻을 때까지 몇 번이고 혹독한
                    검증을 반복합니다.
                    <br />
                    이렇게 엄격한 검증을 거쳐 제품의 스펙이 결정되며, 아웃도어
                    장비로서 호흡하기 시작합니다.
                  </p>
                </div>
                <div className={styles['dev-content-item-img-box']}>
                  <Image
                    src="/img/brand/products/quality/quality-dev-3-pc.webp"
                    alt="dev img 3"
                    fill
                    sizes="59rem"
                  />
                </div>
                <div className={styles['dev-content-item-after']}>
                  <span>가설</span>
                  <Image
                    src="/img/brand/products/quality/quality-dev-icon-pc.webp"
                    alt="dev img 3"
                    width={36}
                    height={80}
                  />
                  <span>검증</span>
                </div>
              </li>
              <li className={styles['dev-content-item']}>
                <div className={styles['dev-content-item-text-box']}>
                  <p className={styles['dev-content-item-text01']}>
                    프로토 타입 + 가설 검증 (제조 방법 · 소재 선정)
                    <span
                      className={styles['dev-content-item-circle03']}
                    ></span>
                  </p>
                  <p className={styles['dev-content-item-text02']}>
                    츠바메산조(燕三条)를 비롯한 장인들에게 개발자가 직접 기술을
                    전수하며 프로토타입을 제작합니다.
                    <br />
                    소재나 재질 선택, 제조 방법, 필드에서의 내구성 등을 단계마다
                    다각도로 검증하고 스펙을 확정합니다.
                    <br />
                    현장 지식이 부족한 젊은 직원들은 “그런 건 만들 수 없다, 다시
                    공부하고 와라.”라는
                    <br />
                    장인들의 질책을 받으며 현장에서 제작의 기본을 배워갑니다.
                  </p>
                </div>
                <div className={styles['dev-content-item-img-box']}>
                  <Image
                    src="/img/brand/products/quality/quality-dev-4-pc.webp"
                    alt="dev img 4"
                    fill
                    sizes="59rem"
                  />
                </div>
                <div className={styles['dev-content-item-after']}>
                  <span>가설</span>
                  <Image
                    src="/img/brand/products/quality/quality-dev-icon-pc.webp"
                    alt="dev img 3"
                    width={36}
                    height={80}
                  />
                  <span>검증</span>
                </div>
              </li>
              <li className={styles['dev-content-item']}>
                <div className={styles['dev-content-item-text-box']}>
                  <p className={styles['dev-content-item-text01']}>
                    제작 + 가설 검증 (품질 유지)
                    <span
                      className={styles['dev-content-item-circle04']}
                    ></span>
                  </p>
                  <p className={styles['dev-content-item-text02']}>
                    엄격한 검증과 사내 심사를 통과한 뒤 제작에 돌입합니다.
                    개발자가 직접 제작 현장에 나가
                    <br />
                    제작물을 최종 확인하는 긴장감 넘치는 순간입니다. 제품 생산이
                    시작된 후에도 고품질의 수준이
                    <br />
                    유지되고 있는지 철저한 프로세스를 통해 매일 검사를 반복하고
                    있습니다.
                    <br />
                    타협 없는 ‘가설 ⇆ 검증’ 작업을 통해 스노우피크는 자신 있게
                    사용자들에게 제품을 전달합니다.
                  </p>
                </div>
                <div className={styles['dev-content-item-img-box']}>
                  <Image
                    src="/img/brand/products/quality/quality-dev-5-pc.webp"
                    alt="dev img 5"
                    fill
                    sizes="59rem"
                  />
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.dim} ref={devDimRef}></div>
      </section>
    </div>
  );
};
