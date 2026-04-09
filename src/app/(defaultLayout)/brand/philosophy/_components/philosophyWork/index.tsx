'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './PhilosophyWork.module.scss';

interface PhilosophyWorkProps {
  onTabChange?: (tab: 'camp' | 'wear' | 'food' | 'life' | 'work') => void;
}

export const PhilosophyWork = ({ onTabChange }: PhilosophyWorkProps) => {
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
              ? '/img/brand/philosophy/work/work-bg-1-pc.webp'
              : '/img/brand/philosophy/work/work-bg-1.webp'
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
              ? '/img/brand/philosophy/work/work-bg-2-pc.webp'
              : '/img/brand/philosophy/work/work-bg-2.webp'
          }
          alt="fixed bg 2"
          fill
          sizes="100vw"
          ref={bg2Ref}
        />
        <Image
          src={
            isPc
              ? '/img/brand/philosophy/work/work-bg-3-pc.webp'
              : '/img/brand/philosophy/work/work-bg-3.webp'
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
            動
          </div>
          <div
            className={styles['intro-content01-text02']}
            ref={introContent01Text02Ref}
          >
            <div className={styles['intro-content01-text02-text01']}>/WORK</div>
            <div className={styles['intro-content01-text02-text02']}>
              일하다
            </div>
          </div>
        </div>

        <div className={styles['intro-content02']} ref={introContent02Ref}>
          <div
            className={styles['intro-content02-text']}
            ref={introContent02TextRef}
          >
            <p className={styles['intro-content02-text-title']}>Problem</p>
            <p className={styles['intro-content02-text-content']}>
              급격한 기술의 발전과
              <br />
              사무적으로 만나는 관계 속에서 길을 잃다.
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
            자연에서 만나 새로운 우리가 되다.
          </p>
          <p className={styles['answer-text01-text03']}>
            눈인사만 주고 받는 얼굴만 아는 사이부터 나란히 앉아 서로의 일상을
            공유하는 사이까지.
            <br />
            회사라는 공간에서 우리는 연결되어 있습니다.
          </p>
        </div>
      </section>

      <section className={styles['section-mind']} ref={sectionMindRef}>
        <h3 className="hide">서로 가까워지고 깊이 이어질 수 있기를</h3>
        <div
          className={styles['mind-sticky-container']}
          ref={mindStickyContainerRef}
        >
          <p className={styles['mind-content']} ref={mindContentRef}>
            하지만 회사 바깥에서의 모습까지 알 수는 없는 우리.
            <br />이 연결을 더 굳건히 만들 수는 없을까요?
            <br />
            <br />
            자연에서 함께 시간을 보내며,
            <br />
            서로 가까워지고 깊이 이어질 수 있기를.
          </p>
        </div>
        <div
          className={styles['mind-flow-container']}
          ref={mindFlowContainerRef}
        >
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/work/work-mind-1-pc.webp'
                : '/img/brand/philosophy/work/work-mind-1.webp'
            }
            alt="flow img 1"
            width={isPc ? 317 : 268}
            height={isPc ? 356 : 300}
            className={styles['mind-flow-img01']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/work/work-mind-2-pc.webp'
                : '/img/brand/philosophy/work/work-mind-2.webp'
            }
            alt="flow img 2"
            width={isPc ? 309 : 260}
            height={isPc ? 325 : 274}
            className={styles['mind-flow-img02']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/work/work-mind-3-pc.webp'
                : '/img/brand/philosophy/work/work-mind-3.webp'
            }
            alt="flow img 3"
            width={isPc ? 348 : 294}
            height={isPc ? 393 : 330}
            className={styles['mind-flow-img03']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/work/work-mind-4-pc.webp'
                : '/img/brand/philosophy/work/work-mind-4.webp'
            }
            alt="flow img 4"
            width={isPc ? 309 : 262}
            height={isPc ? 325 : 276}
            className={styles['mind-flow-img04']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/work/work-mind-5-pc.webp'
                : '/img/brand/philosophy/work/work-mind-5.webp'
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
        <h3 className="hide">오늘만큼은 업무 이야기를 넣어두고</h3>
        <div className={styles['philosophy-content01']}>
          <div className={styles['philosophy-content01-left']}>
            <div className={styles['philosophy-content01-left-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/work/work-philosophy-1-pc.webp'
                    : '/img/brand/philosophy/work/work-philosophy-1.webp'
                }
                alt="work philosophy 1"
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
                오늘만큼은&nbsp;
                <br className="visible-mob" />
                업무 이야기를 넣어두고
              </p>
              <p
                className={styles['philosophy-content01-right-text01-content']}
                ref={philosophyContent01RightText01ContentRef}
              >
                큰 프로젝트를 끝내고 제대로 된 쉼이 필요할 때,
                <br />
                모두 힘을 합쳐 목표를 달성하고 싶을 때,
                <br />
                유대감이 더욱 깊어질 수 있는 자연으로 초대합니다.
                <br /> <br />
                회의실 밖 푸른 하늘 아래 몸을 움직이며
                <br />
                평소와는 조금 다른 대화를 나눠보세요.
                <br />
                오늘만큼은 업무 이야기가 아닌, 서로에 대한 이야기를 나눌 것.
              </p>
            </div>

            <div className={styles['philosophy-content01-right-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/work/work-philosophy-2-pc.webp'
                    : '/img/brand/philosophy/work/work-philosophy-2.webp'
                }
                alt="work philosophy 2"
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
                  ? '/img/brand/philosophy/work/work-philosophy-3-pc.webp'
                  : '/img/brand/philosophy/work/work-philosophy-3.webp'
              }
              alt="work philosophy 3"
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
                모닥불의 힘으로 나누는&nbsp;
                <br className="visible-mob" />속 깊은 대화
              </p>
              <p
                className={styles['philosophy-content03-left-text']}
                ref={philosophyContent03LeftTextRef}
              >
                캠핑의 묘미는 모닥불.
                <br />
                차분히 타오르는 불꽃을 바라보면 마음이 풀리고
                <br />
                서로의 진심을 꺼내기가 수월해집니다.
              </p>
            </div>
          </div>
          <div className={styles['philosophy-content03-right']}>
            <div className={styles['philosophy-content03-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/work/work-philosophy-4-pc.webp'
                    : '/img/brand/philosophy/work/work-philosophy-4.webp'
                }
                alt="work philosophy 4"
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
                    ? '/img/brand/philosophy/work/work-philosophy-5-pc.webp'
                    : '/img/brand/philosophy/work/work-philosophy-5.webp'
                }
                alt="work philosophy 5"
                fill
                sizes="(max-width: 1200px) 24.4rem, 64.3rem"
                ref={philosophyContent04LeftImgRef}
              />
            </div>
          </div>
          <div className={styles['philosophy-content04-right']}>
            <div className={styles['philosophy-content04-right-content']}>
              <p
                className={styles['philosophy-content04-right-text']}
                ref={philosophyContent04RightTextRef}
              >
                그저 바라보기만 해도 위로가 되는 모닥불 앞에서
                <br />
                우리의 마음은 가까워지고,
                <br />
                서로를 믿을 수 있는 진정한 동료로 여기기 시작합니다.
              </p>
            </div>
          </div>
        </div>
        <div className={styles['philosophy-content05']}>
          <div className={styles['philosophy-content05-content']}>
            <div className={styles['philosophy-content05-img-box']}>
              <Image
                src="/img/brand/philosophy/work/work-philosophy-6-pc.webp"
                alt="work philosophy 6"
                fill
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
              일하는 공간을 따라가는 일의 태도
            </h3>
            <p
              className={styles['highlight-sticky-content-text']}
              ref={highlightContentTextRef}
            >
              아웃도어 공간을 실내에 구현하는,
              <br />
              캠핑 기어가 있는 업무 공간을 제안합니다.
              <br />
              공간을 바꾸는 것만으로도 큰 환기가 되기 때문입니다.
              <br />
              <br />
              오피스 가구가 캠핑 기어로, 무거운 회의실이 돔형 텐트로.
              <br />
              우리만의 색다른 오피스에서는
              <br />
              일의 방식도, 관계도 새롭게 정의됩니다.
            </p>
          </div>
        </div>
        <div className={styles.dim} ref={highlightDimRef}></div>
      </section>

      <div className={styles['section-logo']}>
        <div className={styles['logo-hexagon']}>
          <span className={styles['logo-hexagon-text01']}>動</span>
          <span className={styles['logo-hexagon-text02']}>WORK</span>
        </div>
      </div>

      <section className={styles['section-message']}>
        <h3 className="hide">늘 곁에 있는 사람들과 새로운 길을 찾다</h3>
        <p className={styles['message-text01']} ref={messageText01Ref}>
          “Finding new paths with the people who are always by our side.”
        </p>
        <p className={styles['message-text02']} ref={messageText02Ref}>
          늘 곁에 있는 사람들과 새로운 길을 찾다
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
                handleExperienceItemClick('wear');
              }}
            >
              <Image
                src="/img/brand/philosophy/philosophy-exp-wear-pc.webp"
                alt="experience img 3"
                fill
                sizes="32.6rem"
              />
              <div className={styles['experience-item-content']}>
                <span className={styles['experience-item-content-text01']}>
                  衣
                </span>
                <span className={styles['experience-item-content-text02']}>
                  WEAR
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
                handleExperienceItemClick('food');
              }}
            >
              <Image
                src="/img/brand/philosophy/philosophy-exp-food-pc.webp"
                alt="experience img 1"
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
                experienceListItemRefs.current[3] = el;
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
                alt="experience img 4"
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
        </ul>
      </section>
    </div>
  );
};
