'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './PhilosophyWear.module.scss';

interface PhilosophyWearProps {
  onTabChange?: (tab: 'camp' | 'wear' | 'food' | 'life' | 'work') => void;
}

export const PhilosophyWear = ({ onTabChange }: PhilosophyWearProps) => {
  const isPc = useBreakpoint('pc');
  const containerRef = useRef<HTMLDivElement>(null);
  const bg2Ref = useRef<HTMLImageElement>(null);
  const bg3Ref = useRef<HTMLImageElement>(null);
  const introBgRef = useRef<HTMLImageElement>(null);
  const sectionIntroRef = useRef<HTMLElement>(null);
  const introContent01Ref = useRef<HTMLDivElement>(null);
  const introContent01Text01Ref = useRef<HTMLDivElement>(null);
  const introContent01Text02Ref = useRef<HTMLDivElement>(null);
  const introContent02Ref = useRef<HTMLDivElement>(null);
  const introContent02TextRef = useRef<HTMLDivElement>(null);
  const introDimRef = useRef<HTMLDivElement>(null);
  const answerText01Ref = useRef<HTMLDivElement>(null);
  const sectionMindRef = useRef<HTMLElement>(null);
  const mindStickyContainerRef = useRef<HTMLDivElement>(null);
  const mindContentRef = useRef<HTMLParagraphElement>(null);
  const mindFlowContainerRef = useRef<HTMLDivElement>(null);
  const mindDimRef = useRef<HTMLDivElement>(null);
  const sectionHighlightRef = useRef<HTMLElement>(null);
  const highlightStickyContainerRef = useRef<HTMLDivElement>(null);
  const highlightDimRef = useRef<HTMLDivElement>(null);
  const highlightContentTitleRef = useRef<HTMLHeadingElement>(null);
  const highlightContentTextRef = useRef<HTMLParagraphElement>(null);
  const highlightContentText02Ref = useRef<HTMLParagraphElement>(null);
  const experienceTitleRef = useRef<HTMLHeadingElement>(null);
  const experienceTextRef = useRef<HTMLParagraphElement>(null);
  const sectionExperienceRef = useRef<HTMLElement>(null);
  const experienceListItemRefs = useRef<HTMLLIElement[]>([]);
  const messageText01Ref = useRef<HTMLParagraphElement>(null);
  const messageText02Ref = useRef<HTMLParagraphElement>(null);
  const philosophyContent01RightText01TitleRef =
    useRef<HTMLParagraphElement>(null);
  const philosophyContent01RightText01ContentRef =
    useRef<HTMLParagraphElement>(null);
  const philosophyContent03LeftTitleRef = useRef<HTMLParagraphElement>(null);
  const philosophyContent03LeftTextRef = useRef<HTMLParagraphElement>(null);
  const philosophyContent04RightTitleRef = useRef<HTMLParagraphElement>(null);
  const philosophyContent04RightTextRef = useRef<HTMLParagraphElement>(null);
  const philosophyContent01LeftImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent01RightImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent02ImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent03RightImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent04LeftImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent05ImgRef = useRef<HTMLImageElement>(null);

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
    answerText01Ref,
    mindContentRef,
    experienceTitleRef,
    experienceTextRef,
    messageText01Ref,
    messageText02Ref,
    highlightContentTitleRef,
    highlightContentTextRef,
    highlightContentText02Ref,
    philosophyContent01RightText01TitleRef,
    philosophyContent01RightText01ContentRef,
    philosophyContent03LeftTitleRef,
    philosophyContent03LeftTextRef,
    philosophyContent04RightTitleRef,
    philosophyContent04RightTextRef,
  ];
  const scaleMotionItems = [
    philosophyContent01LeftImgRef,
    philosophyContent01RightImgRef,
    philosophyContent02ImgRef,
    philosophyContent03RightImgRef,
    philosophyContent04LeftImgRef,
    philosophyContent05ImgRef,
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

  const handleExperienceItemClick = (
    tab: 'camp' | 'wear' | 'food' | 'life' | 'work',
  ) => {
    if (onTabChange) {
      onTabChange(tab);
    }

    document.documentElement.scrollIntoView({
      block: 'start',
      behavior: 'instant',
    });
  };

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
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      commonCtx.revert();
    };
  }, []);

  useEffect(() => {
    let pcCtx: gsap.Context | null;
    let moCtx: gsap.Context | null;

    if (isPc) {
      pcCtx = gsap.context(() => {
        const introTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionIntroRef.current,
            start: 'top top',
            end: '+=100%',
            scrub: true,
            pin: true,
            anticipatePin: 1,
            toggleActions: 'play none none none',
          },
        });

        introTimeline
          .to(introContent01Ref.current, { y: '-100vh', ease: 'none' })
          .to(introDimRef.current, { opacity: 1, duration: 1 }, '<')
          .to(introContent02Ref.current, { y: '-100vh', ease: 'none' }, '<');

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

        const section02FlowContentHeight =
          mindFlowContainerRef.current?.clientHeight;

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
              y: `-${String(section02FlowContentHeight)}px`,
              duration: 5,
            },
          );

        const section03Timeline = gsap.timeline({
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

        section03Timeline
          .to(highlightDimRef.current, { opacity: 1 })
          .fromTo(
            highlightStickyContainerRef.current,
            { y: '100vh' },
            { y: '0', duration: 1 },
            '<0.2',
          );

        const experienceTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionExperienceRef.current,
            start: 'top 50%',
            toggleActions: 'play none none none',
          },
        });

        experienceTimeline.from(experienceListItemRefs.current, {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: {
            amount: 0.7,
          },
        });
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

        section01Timeline.to(introDimRef.current, {
          opacity: 1,
          duration: 1,
        });

        const section03Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionMindRef.current,
            start: 'top top',
            end: '+=200%',
            scrub: true,
          },
        });

        section03Timeline.to(mindDimRef.current, {
          opacity: 1,
          duration: 1,
        });

        const section05Timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionHighlightRef.current,
            start: 'top top',
            end: '+=200%',
            scrub: true,
          },
        });

        section05Timeline.to(highlightDimRef.current, {
          opacity: 1,
          duration: 1,
        });

        const experienceTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionExperienceRef.current,
            start: 'top 50%',
            toggleActions: 'play none none none',
          },
        });

        experienceTimeline.from(experienceListItemRefs.current, {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: {
            amount: 0.7,
          },
        });
      });
    }

    return () => {
      if (pcCtx) pcCtx.revert();
      if (moCtx) moCtx.revert();
    };
  }, [isPc]);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles['fixed-container']}>
        <Image
          src={
            isPc
              ? '/img/brand/philosophy/wear/wear-bg-1-pc.webp'
              : '/img/brand/philosophy/wear/wear-bg-1.webp'
          }
          alt="fixed bg 1"
          fill
          sizes="100vw"
          ref={introBgRef}
          priority
        />
        <Image
          src={
            isPc
              ? '/img/brand/philosophy/wear/wear-bg-2-pc.webp'
              : '/img/brand/philosophy/wear/wear-bg-2.webp'
          }
          alt="fixed bg 2"
          fill
          sizes="100vw"
          ref={bg2Ref}
        />
        <Image
          src={
            isPc
              ? '/img/brand/philosophy/wear/wear-bg-3-pc.webp'
              : '/img/brand/philosophy/wear/wear-bg-3.webp'
          }
          alt="fixed bg 3"
          fill
          sizes="100vw"
          ref={bg3Ref}
        />
      </div>

      <section className={styles['section-intro']} ref={sectionIntroRef}>
        <h3 className="hide">Problem</h3>
        <div className={styles['intro-content01']} ref={introContent01Ref}>
          <div
            className={styles['intro-content01-text01']}
            ref={introContent01Text01Ref}
          >
            衣
          </div>
          <div
            className={styles['intro-content01-text02']}
            ref={introContent01Text02Ref}
          >
            <div className={styles['intro-content01-text02-text01']}>/WEAR</div>
            <div className={styles['intro-content01-text02-text02']}>입다</div>
          </div>
        </div>

        <div className={styles['intro-content02']} ref={introContent02Ref}>
          <div
            className={styles['intro-content02-text']}
            ref={introContent02TextRef}
          >
            <p className={styles['intro-content02-text-title']}>Problem</p>
            <p className={styles['intro-content02-text-content']}>
              옷은 빠르게 소비되고&nbsp;
              <br className="visible-mob" />
              빠르게 잊힌다.
            </p>
          </div>
        </div>
        <div className={styles.dim} ref={introDimRef}></div>
      </section>

      <section className={styles['section-answer']}>
        <h3 className="hide">Our Answer</h3>
        <div className={styles['answer-text01']} ref={answerText01Ref}>
          <p className={styles['answer-text01-text01']}>Our Answer</p>
          <p className={styles['answer-text01-text02']}>
            필드와 도시, 일상과 자연을 잇다.
          </p>
          <p className={styles['answer-text01-text03']}>
            산자연과 사람을 잇겠다는 스노우피크의 철학은 옷에서도 드러납니다.
            <br />
            캠퍼의 옷에는 어떤 기능이 필요할지,
            <br />
            어떤 디자인이어야 일상에서도 입을 수 있을지,
            <br />
            옷이 쓰레기가 되지 않는 방법은 무엇일지.
            <br />
            스노우피크는 오랜 시간 치열하게 고민했습니다.
          </p>
        </div>
      </section>

      <section className={styles['section-mind']} ref={sectionMindRef}>
        <h3 className="hide">옷에 담은 진심</h3>
        <div
          className={styles['mind-sticky-container']}
          ref={mindStickyContainerRef}
        >
          <p className={styles['mind-content']} ref={mindContentRef}>
            비와 바람, 불씨에 끄떡없을 것.
            <br />
            자연과 일상의 경계를 두지 말 것.
            <br />
            환경을 생각하는 순환형 의복을 만들 것.
            <br />
            <br />
            이것이 우리가 옷에 담은 진심입니다.
          </p>
        </div>
        <div
          className={styles['mind-flow-container']}
          ref={mindFlowContainerRef}
        >
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/wear/wear-mind-1-pc.webp'
                : '/img/brand/philosophy/wear/wear-mind-1.webp'
            }
            alt="flow img 1"
            width={isPc ? 317 : 268}
            height={isPc ? 356 : 300}
            className={styles['mind-flow-img01']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/wear/wear-mind-2-pc.webp'
                : '/img/brand/philosophy/wear/wear-mind-2.webp'
            }
            alt="flow img 2"
            width={isPc ? 309 : 260}
            height={isPc ? 325 : 274}
            className={styles['mind-flow-img02']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/wear/wear-mind-3-pc.webp'
                : '/img/brand/philosophy/wear/wear-mind-3.webp'
            }
            alt="flow img 3"
            width={isPc ? 348 : 294}
            height={isPc ? 393 : 330}
            className={styles['mind-flow-img03']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/wear/wear-mind-4-pc.webp'
                : '/img/brand/philosophy/wear/wear-mind-4.webp'
            }
            alt="flow img 4"
            width={isPc ? 309 : 262}
            height={isPc ? 325 : 276}
            className={styles['mind-flow-img04']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/wear/wear-mind-5-pc.webp'
                : '/img/brand/philosophy/wear/wear-mind-5.webp'
            }
            alt="flow img 4"
            width={isPc ? 309 : 262}
            height={isPc ? 325 : 274}
            className={styles['mind-flow-img05']}
          />
        </div>
        <div className={styles.dim} ref={mindDimRef}></div>
      </section>

      <section className={styles['section-philosophy']}>
        <h3 className="hide">자연 속에서 진정 자유롭게</h3>
        <div className={styles['philosophy-content01']}>
          <div className={styles['philosophy-content01-left']}>
            <div className={styles['philosophy-content01-left-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/wear/wear-philosophy-1-pc.webp'
                    : '/img/brand/philosophy/wear/wear-philosophy-1.webp'
                }
                alt="wear philosophy 1"
                fill
                sizes="(max-width: 1200px) 31rem, 81.2rem"
                ref={philosophyContent01LeftImgRef}
              />
            </div>
          </div>
          <div className={styles['philosophy-content01-right']}>
            <div className={styles['philosophy-content01-right-text01']}>
              <p
                className={styles['philosophy-content01-right-text01-title']}
                ref={philosophyContent01RightText01TitleRef}
              >
                자연 속에서 진정 자유롭게
              </p>
              <p
                className={styles['philosophy-content01-right-text01-content']}
                ref={philosophyContent01RightText01ContentRef}
              >
                자연에 머무는 동안 더 편안하게 움직일 수 있도록 기능에
                충실했습니다.
                <br />
                궂은 날씨에도 쾌적하게 지낼 수 있는 방수 기능,
                <br />
                겨울철 활동에는 옷 안의 열기를 신속히 빼내고,
                <br />
                움직이지 않을 때는 체온을 유지하는 투습성.
                <br />
                나뭇가지나 돌에 긁혀도 쉽게 찢어지지 않는 내구성.
                <br />
                거친 자연 속에서도 캠프는 끝나지 않습니다.
              </p>
            </div>

            <div className={styles['philosophy-content01-right-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/wear/wear-philosophy-2-pc.webp'
                    : '/img/brand/philosophy/wear/wear-philosophy-2.webp'
                }
                alt="wear philosophy 2"
                fill
                sizes="(max-width: 1200px) 20rem, 52.8rem"
                ref={philosophyContent01RightImgRef}
              />
            </div>
          </div>
        </div>
        <div className={styles['philosophy-content02']}>
          <div className={styles['philosophy-content02-img-box']}>
            <Image
              src={
                isPc
                  ? '/img/brand/philosophy/wear/wear-philosophy-3-pc.webp'
                  : '/img/brand/philosophy/wear/wear-philosophy-3.webp'
              }
              alt="wear philosophy 3"
              fill
              sizes="(max-width: 1200px) 32rem, 84.2rem"
              ref={philosophyContent02ImgRef}
            />
          </div>
        </div>
        <div className={styles['philosophy-content03']}>
          <div className={styles['philosophy-content03-left']}>
            <div className={styles['philosophy-content03-left-content']}>
              <p
                className={styles['philosophy-content03-left-title']}
                ref={philosophyContent03LeftTitleRef}
              >
                따뜻하고 안전한 대화를 위해
              </p>
              <p
                className={styles['philosophy-content03-left-text']}
                ref={philosophyContent03LeftTextRef}
              >
                모닥불을 바라보며 이야기를 나누는 동안 우리는 더욱 깊게
                연결됩니다.
                <br />
                하지만 모닥불에서 날아오는 불씨는 이따금 옷에 구멍을 내기도
                합니다.
                <br />그 시간을 걱정없이 보낼 수 있도록 난연소재를 집중
                개발했습니다.
                <br />
                스노우피크가 사용하는 원단은 소방대원의 방화복,&nbsp;
                <br className="visible-pc" />
                공장의 워크웨어에 사용되는 소재로
                <br />
                불에 잘 타지 않고, 불씨가 떨어져도 자연스레 사그라듭니다.
              </p>
            </div>
          </div>
          <div className={styles['philosophy-content03-right']}>
            <div className={styles['philosophy-content03-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/wear/wear-philosophy-4-pc.webp'
                    : '/img/brand/philosophy/wear/wear-philosophy-4.webp'
                }
                alt="wear philosophy 4"
                fill
                sizes="(max-width: 1200px) 20.1rem, 52.8rem"
                ref={philosophyContent03RightImgRef}
              />
            </div>
          </div>
        </div>
        <div className={styles['philosophy-content04']}>
          <div className={styles['philosophy-content04-left']}>
            <div className={styles['philosophy-content04-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/wear/wear-philosophy-5-pc.webp'
                    : '/img/brand/philosophy/wear/wear-philosophy-5.webp'
                }
                alt="wear philosophy 5"
                fill
                sizes="(max-width: 1200px) 24.4rem, 64.3rem"
                ref={philosophyContent04LeftImgRef}
              />
            </div>
          </div>
          <div className={styles['philosophy-content04-right']}>
            <div className={styles['philosophy-content04-right-content']}>
              <p
                className={styles['philosophy-content04-right-title']}
                ref={philosophyContent04RightTitleRef}
              >
                유행을 좇지 않는다.
              </p>
              <p
                className={styles['philosophy-content04-right-text']}
                ref={philosophyContent04RightTextRef}
              >
                패션과 어패럴의 차이를 아시나요?
                <br />
                패션은 유행과 트렌드를, 어패럴은 의복 자체를 뜻합니다.
                <br />
                스노우피크는 어패럴에 집중합니다.
                <br />
                <br />
                물건이 넘치는 시대에 경종을 울리며,
                <br />
                필드와 도시에서 모두 입을 수 있는 활용도 높은 옷을 만듭니다.
                <br />
                매일 입기 좋은 부담 없는 디자인으로 자연과 일상을 자유롭게
                오갑니다.
              </p>
            </div>
          </div>
        </div>
        <div className={styles['philosophy-content05']}>
          <div className={styles['philosophy-content05-content']}>
            <div className={styles['philosophy-content05-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/wear/wear-philosophy-6-pc.webp'
                    : '/img/brand/philosophy/wear/wear-philosophy-6.webp'
                }
                alt="wear philosophy 6"
                fill
                sizes="(max-width: 1200px) 34.6rem, 90.8rem"
                ref={philosophyContent05ImgRef}
              />
            </div>
          </div>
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
          <div className={styles['highlight-sticky-content']}>
            <h3
              className={styles['highlight-sticky-content-title']}
              ref={highlightContentTitleRef}
            >
              쓰레기 없이, 옷에서 옷으로.
            </h3>
            <p
              className={styles['highlight-sticky-content-text']}
              ref={highlightContentTextRef}
            >
              제품 제조 과정에서 나오는 자투리 원단을 모두 회수하고 분쇄해 다시
              실로 만들어 새로운 원료로 사용합니다.
              <br />
              <br />
              또한 홀가먼트 편직기를 도입해 옷을 한 번에 통째로 짜올려&nbsp;
              <br className="visible-pc" />
              봉합할 때 발생하는 쓰레기를 줄입니다.
              <br />
              우리는 순환형 옷 만들기를 실행하고, 꿈꾸고 있습니다.
            </p>
            <p
              className={styles['highlight-sticky-content-text02']}
              ref={highlightContentText02Ref}
            >
              WHOLEGARMENT® 및 홀가먼트®는 주식회사 시마세이키 제작소의 등록
              상표입니다.
            </p>
          </div>
        </div>
        <div className={styles.dim} ref={highlightDimRef}></div>
      </section>

      <div className={styles['section-logo']}>
        <div className={styles['logo-hexagon']}>
          <span className={styles['logo-hexagon-text01']}>衣</span>
          <span className={styles['logo-hexagon-text02']}>WEAR</span>
        </div>
      </div>

      <section className={styles['section-message']}>
        <h3 className="hide">자연을 생각하며, 자연을 입는다.</h3>
        <p className={styles['message-text01']} ref={messageText01Ref}>
          “Think of nature. Wear nature.”
        </p>
        <p className={styles['message-text02']} ref={messageText02Ref}>
          자연을 생각하며, 자연을 입는다.
        </p>
      </section>

      <section
        className={styles['section-experience']}
        ref={sectionExperienceRef}
      >
        <h3 className={styles['experience-title']} ref={experienceTitleRef}>
          Snow Peak Experience
        </h3>
        <p className={styles['experience-text']} ref={experienceTextRef}>
          자연을 느끼고 그 속에서 시간을 보내며, 우리가 자연으로 향해야 하는
          이유를 직접 경험할 수 있습니다.
        </p>
        <ul className={styles['experience-list']}>
          <li
            className={styles['experience-item']}
            ref={el => {
              if (el) {
                experienceListItemRefs.current[0] = el;
              }
            }}
          >
            <button
              type="button"
              className={styles['experience-item-button']}
              onClick={() => {
                handleExperienceItemClick('food');
              }}
            >
              <Image
                src="/img/brand/philosophy/philosophy-exp-food-pc.webp"
                alt="experience img 2"
                fill
                sizes="32.6rem"
              />
              <div className={styles['experience-item-content']}>
                <span className={styles['experience-item-content-text01']}>
                  食
                </span>
                <span className={styles['experience-item-content-text02']}>
                  FOOD
                </span>
              </div>
            </button>
          </li>
          <li
            className={styles['experience-item']}
            ref={el => {
              if (el) {
                experienceListItemRefs.current[1] = el;
              }
            }}
          >
            <button
              type="button"
              className={styles['experience-item-button']}
              onClick={() => {
                handleExperienceItemClick('life');
              }}
            >
              <Image
                src="/img/brand/philosophy/philosophy-exp-life-pc.webp"
                alt="experience img 3"
                fill
                sizes="32.6rem"
              />
              <div className={styles['experience-item-content']}>
                <span className={styles['experience-item-content-text01']}>
                  住
                </span>
                <span className={styles['experience-item-content-text02']}>
                  LIFE
                </span>
              </div>
            </button>
          </li>
          <li
            className={styles['experience-item']}
            ref={el => {
              if (el) {
                experienceListItemRefs.current[2] = el;
              }
            }}
          >
            <button
              type="button"
              className={styles['experience-item-button']}
              onClick={() => {
                handleExperienceItemClick('work');
              }}
            >
              <Image
                src="/img/brand/philosophy/philosophy-exp-work-pc.webp"
                alt="experience img 4"
                fill
                sizes="32.6rem"
              />
              <div className={styles['experience-item-content']}>
                <span className={styles['experience-item-content-text01']}>
                  動
                </span>
                <span className={styles['experience-item-content-text02']}>
                  WORK
                </span>
              </div>
            </button>
          </li>
          <li
            className={styles['experience-item']}
            ref={el => {
              if (el) {
                experienceListItemRefs.current[3] = el;
              }
            }}
          >
            <button
              type="button"
              className={styles['experience-item-button']}
              onClick={() => {
                handleExperienceItemClick('camp');
              }}
            >
              <Image
                src="/img/brand/philosophy/philosophy-exp-camp-pc.webp"
                alt="experience img 1"
                fill
                sizes="32.6rem"
              />
              <div className={styles['experience-item-content']}>
                <span className={styles['experience-item-content-text01']}>
                  遊
                </span>
                <span className={styles['experience-item-content-text02']}>
                  CAMP
                </span>
              </div>
            </button>
          </li>
        </ul>
      </section>
    </div>
  );
};
