import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useTextMotion from '@/libs/hooks/useTextMotion';

import styles from './ProductsOriginality.module.scss';

const ProductsOriginality = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const introBgRef = useRef<HTMLImageElement>(null);
  const sectionIntroRef = useRef<HTMLElement>(null);
  const introFlowContainerRef = useRef<HTMLDivElement>(null);
  const introStickyContainerRef = useRef<HTMLDivElement>(null);
  const introContentRef = useRef<HTMLParagraphElement>(null);
  const introDimRef = useRef<HTMLDivElement>(null);
  const materialText01Ref = useRef<HTMLParagraphElement>(null);
  const materialText02Ref = useRef<HTMLParagraphElement>(null);
  const materialText03Ref = useRef<HTMLParagraphElement>(null);

  const fixedBgItems = [
    {
      bgRef: introBgRef,
      startRef: sectionIntroRef,
    },
  ];

  const textMotionItems = [
    introContentRef,
    materialText01Ref,
    materialText02Ref,
    materialText03Ref,
  ];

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

      const introSectionTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionIntroRef.current,
          start: 'top top',
          end: '+=500%',
          scrub: true,
          pin: true,
          anticipatePin: 1,
          toggleActions: 'play none none none',
        },
      });

      const flowContentHeight = introFlowContainerRef.current?.clientHeight;

      introSectionTimeline
        .to(introDimRef.current, { opacity: 1, duration: 1 })
        .to(introStickyContainerRef.current, { y: '0', duration: 1 }, '<0.2')
        .fromTo(
          introFlowContainerRef.current,
          {
            y: '100vh',
          },
          {
            y: `-${String(flowContentHeight)}px`,
            duration: 5,
          },
        );
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      commonCtx.revert();
    };
  }, []);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.container} ref={containerRef}>
        <div className={styles['fixed-container']}>
          <Image
            src={'/img/brand/products/originality/originality-bg-1-pc.webp'}
            alt="fixed bg 1"
            fill
            sizes="100vw"
            ref={introBgRef}
            priority
          />
        </div>
      </div>

      <section className={styles['section-intro']} ref={sectionIntroRef}>
        <h3 className="hide">쾌적 기준 치수</h3>
        <div
          className={styles['intro-sticky-container']}
          ref={introStickyContainerRef}
        >
          <div className={styles['intro-content']} ref={introContentRef}>
            <p className={styles['intro-content-text01']}>쾌적 기준 치수</p>
            <p className={styles['intro-content-text02']}>
              필드에서 알루미늄 파이프와(IGT 다리)의 조합으로 사용되는 데스크의
              대표 제품인
              <br />
              멀티펑션 스탠드는 1987년 발매되어 아웃도어 필드에 큰 충격과 혁신을
              일으킨 제품입니다.
              <br />
              철저한 검증에 의해 정해진 660mm라는 높이는 단순히 기어를
              만들어내기 위함이 아니었습니다. 모든 상황에 대한 철저한 검증을
              실시한 결과 투버너를 상판에 얹어 사용 시 충족되는 수치의 결과가
              660mm였습니다. 스노우피크의 모든 제품에는 예외 없이 엄격한 검증에
              의해 만들어진 수치가 설정되어 있습니다.
              <br />
              <br />
              모든 수치는 아웃도어 필드에서 최적의 쾌적함을 추구합니다.
              <br />이 수치를 우리는 ”쾌적 기준 치수”라고 합니다.
              <br />
              서서 조리를 하는 하이 스타일은 지상고 830mm,
              <br />
              의자에 앉아 식사를 하는 미들 스타일은 660mm,
              <br />
              벤치에 앉아 BBQ를 즐기는 로우 스타일은 400mm,
              <br />
              땅에 직접 앉아 조리나 식사를 즐길 수 있는 그라운드 스타일은
              <br />
              지상고 300mm의 기준 치수를 가지고 있습니다.
              <br /> 오래 전 기어와 오늘날의 기어를 불편함 없이 호환하여 쓸 수
              있는 이유입니다.
            </p>
          </div>
        </div>
        <div
          className={styles['intro-flow-container']}
          ref={introFlowContainerRef}
        >
          <Image
            src={'/img/brand/products/originality/originality-intro-1-pc.webp'}
            alt="flow img 1"
            width={600}
            height={370}
            className={styles['intro-flow-img01']}
          />
          <Image
            src={'/img/brand/products/originality/originality-intro-2-pc.webp'}
            alt="flow img 2"
            width={477}
            height={330}
            className={styles['intro-flow-img02']}
          />
          <Image
            src={'/img/brand/products/originality/originality-intro-3-pc.webp'}
            alt="flow img 3"
            width={425}
            height={400}
            className={styles['intro-flow-img03']}
          />
          <Image
            src={'/img/brand/products/originality/originality-intro-4-pc.webp'}
            alt="flow img 4"
            width={458}
            height={361}
            className={styles['intro-flow-img04']}
          />
        </div>
        <div className={styles.dim} ref={introDimRef}></div>
      </section>

      <section className={styles['section-material']}>
        <h3 className="hide">환경을 생각하는 소재</h3>
        <p className={styles['material-text01']} ref={materialText01Ref}>
          환경을 생각하는 소재
        </p>
        <p className={styles['material-text02']} ref={materialText02Ref}>
          2006년 스노우피크는 이전에 사용하였던 시나베니아 재질에서 대나무
          집성재로 변경하였습니다. 보통 일반 수목은 자원으로 활용되기까지 약
          20년이 걸리지만, 대나무는 성장 속도가 빨라 약 3~5년이면 완전히
          자랍니다. 대나무는 뿌리를 내리는 속도도 빠르기 때문에 적절히 솎아내지
          않으면 죽림 전체가 시들 수 있어 주기적인 활용이 필요합니다. 그래서
          스노우피크는 일반 목재 대신 성장 속도가 빠른 대나무를 활용하여 산림
          자원을 보호하기로 했습니다.
        </p>
        <div className={styles['material-bg']}></div>
        <p className={styles['material-text03']} ref={materialText03Ref}>
          자연 보호뿐만 아니라 사용자도 보호합니다.
          <br />
          대나무의 프리페놀 성분은 항산화 작용으로 진드기와 잡균 번식이 어렵게
          하고,
          <br />
          테르펜 성분에 의한 피톤치드 효과는 심신 안정을 가져다줍니다.
          <br />
          높은 강도와 적당한 탄력을 동시에 가지고 있어 충격 흡수가 뛰어나
          안전하게, 오래 사용할 수 있습니다.
          <br />
          스노우피크는 우리의 터전과 유저를 위해 작은 것부터 곧바로 실천합니다.
        </p>
      </section>
    </div>
  );
};

export default ProductsOriginality;
