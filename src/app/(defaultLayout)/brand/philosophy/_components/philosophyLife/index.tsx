'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './PhilosophyLife.module.scss';

interface PhilosophyLifeProps {
  onTabChange?: (tab: 'camp' | 'wear' | 'food' | 'life' | 'work') => void;
}

export const PhilosophyLife = ({ onTabChange }: PhilosophyLifeProps) => {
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
              ? '/img/brand/philosophy/life/life-bg-1-pc.webp'
              : '/img/brand/philosophy/life/life-bg-1.webp'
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
              ? '/img/brand/philosophy/life/life-bg-2-pc.webp'
              : '/img/brand/philosophy/life/life-bg-2.webp'
          }
          alt="fixed bg 2"
          fill
          sizes="100vw"
          ref={bg2Ref}
        />
        <Image
          src={
            isPc
              ? '/img/brand/philosophy/life/life-bg-3-pc.webp'
              : '/img/brand/philosophy/life/life-bg-3.webp'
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
            住
          </div>
          <div
            className={styles['intro-content01-text02']}
            ref={introContent01Text02Ref}
          >
            <div className={styles['intro-content01-text02-text01']}>/LIFE</div>
            <div className={styles['intro-content01-text02-text02']}>살다</div>
          </div>
        </div>

        <div className={styles['intro-content02']} ref={introContent02Ref}>
          <div
            className={styles['intro-content02-text']}
            ref={introContent02TextRef}
          >
            <p className={styles['intro-content02-text-title']}>Problem</p>
            <p className={styles['intro-content02-text-content']}>
              자연을 느끼기 어려운 주거 환경,
              <br />
              바로 곁에 있는 자연도 흘려보내게 된다.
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
            다시,
            <br />
            자연을 느끼는 삶으로
          </p>
          <p className={styles['answer-text01-text03']}>
            지역의 기후와 토양에 맞춰 발전된 가옥 구조,
            <br />
            시원한 그늘을 드리우는 처마, 뜨끈한 아랫목. 낮은 담장과 너른 마당.
            <br />
            옛집들은 자연에 순응하면서 조화를 꾀했습니다.
          </p>
        </div>
      </section>

      <section className={styles['section-mind']} ref={sectionMindRef}>
        <h3 className="hide">그것이 스노우피크가 바라는 진정한 생활</h3>
        <div
          className={styles['mind-sticky-container']}
          ref={mindStickyContainerRef}
        >
          <p className={styles['mind-content']} ref={mindContentRef}>
            그러나 시간이 흘러 집은 높아지고 육중해지며 땅으로부터 멀어졌습니다.
            <br />
            그만큼 이웃과의 관계도 희미해지고,
            <br />
            사람과 사람, 사람과 자연의 거리는 단절되었습니다.
            <br />
            <br />
            자연과 함께하는 삶을 다시 한 번 일상으로 되돌리는 일.
            <br />
            도시에서도 자연을 느끼며 사는 일.
            <br />
            그것이 스노우피크가 바라는 진정한 생활입니다.
          </p>
        </div>
        <div
          className={styles['mind-flow-container']}
          ref={mindFlowContainerRef}
        >
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/life/life-mind-1-pc.webp'
                : '/img/brand/philosophy/life/life-mind-1.webp'
            }
            alt="flow img 1"
            width={isPc ? 317 : 268}
            height={isPc ? 356 : 300}
            className={styles['mind-flow-img01']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/life/life-mind-2-pc.webp'
                : '/img/brand/philosophy/life/life-mind-2.webp'
            }
            alt="flow img 2"
            width={isPc ? 309 : 260}
            height={isPc ? 325 : 274}
            className={styles['mind-flow-img02']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/life/life-mind-3-pc.webp'
                : '/img/brand/philosophy/life/life-mind-3.webp'
            }
            alt="flow img 3"
            width={isPc ? 348 : 294}
            height={isPc ? 393 : 330}
            className={styles['mind-flow-img03']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/life/life-mind-4-pc.webp'
                : '/img/brand/philosophy/life/life-mind-4.webp'
            }
            alt="flow img 4"
            width={isPc ? 309 : 262}
            height={isPc ? 325 : 276}
            className={styles['mind-flow-img04']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/life/life-mind-5-pc.webp'
                : '/img/brand/philosophy/life/life-mind-5.webp'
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
        <h3 className="hide">어디에나 초록은 있다.</h3>
        <div className={styles['philosophy-content01']}>
          <div className={styles['philosophy-content01-left']}>
            <div className={styles['philosophy-content01-left-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/life/life-philosophy-1-pc.webp'
                    : '/img/brand/philosophy/life/life-philosophy-1.webp'
                }
                alt="life philosophy 1"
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
                어디에나 초록은 있다.
              </p>
              <p
                className={styles['philosophy-content01-right-text01-content']}
                ref={philosophyContent01RightText01ContentRef}
              >
                도시에도 자연은 존재합니다.
                <br />
                해가 뜨고 달이 지고, 철마다 꽃이 피고, 푸른 하늘은 끝없이
                이어집니다.
                <br />
                하지만 우리는 이 자연을 좀처럼 눈에 담지 못하고 있습니다.
                <br />
                우리는 자연이 보내는 손짓을 제대로 눈치채고 있는 걸까요?
              </p>
            </div>

            <div className={styles['philosophy-content01-right-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/life/life-philosophy-2-pc.webp'
                    : '/img/brand/philosophy/life/life-philosophy-2.webp'
                }
                alt="life philosophy 2"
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
                  ? '/img/brand/philosophy/life/life-philosophy-3-pc.webp'
                  : '/img/brand/philosophy/life/life-philosophy-3.webp'
              }
              alt="life philosophy 3"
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
                마주하는 계절
              </p>
              <p
                className={styles['philosophy-content03-left-text']}
                ref={philosophyContent03LeftTextRef}
              >
                모처럼 떠난 캠핑.
                <br />
                싱그러운 풀냄새와 높은 하늘,&nbsp;
                <br className="visible-mob" />
                활짝 핀 꽃에서 계절을 마주합니다.
                <br />
                일상에서 놓치고 있던 순간을 마음껏 음미합니다.
                <br />
                <br />
                계절을 온몸으로 느끼는 법을 배워&nbsp;
                <br className="visible-mob" />
                일상으로 돌아오니&nbsp;
                <br className="visible-pc" />
                평소였으면 무심히 지나쳤을 가로수에 눈길이 갑니다.
              </p>
            </div>
          </div>
          <div className={styles['philosophy-content03-right']}>
            <div className={styles['philosophy-content03-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/life/life-philosophy-4-pc.webp'
                    : '/img/brand/philosophy/life/life-philosophy-4.webp'
                }
                alt="life philosophy 4"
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
                    ? '/img/brand/philosophy/life/life-philosophy-5-pc.webp'
                    : '/img/brand/philosophy/life/life-philosophy-5.webp'
                }
                alt="life philosophy 5"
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
                푸른 잎을 보며 “아, 5월이구나.”
                <br />
                우수수 떨어진 낙엽을 보며 “겨울이 왔구나.”
                <br />
                우리는 그렇게 계절을 느낍니다.
              </p>
            </div>
          </div>
        </div>
        <div className={styles['philosophy-content05']}>
          <div className={styles['philosophy-content05-content']}>
            <div className={styles['philosophy-content05-img-box']}>
              <Image
                src="/img/brand/philosophy/life/life-philosophy-6-pc.webp"
                alt="life philosophy 6"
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
              일상에 쉼표 찍기
            </h3>
            <p
              className={styles['highlight-sticky-content-text']}
              ref={highlightContentTextRef}
            >
              집 앞 공원, 가까운 하천.
              <br />
              날씨가 좋은 휴일이면 문 밖으로 나섭니다.
              <br />
              <br />
              의자 하나만 있어도 충분합니다.
              <br />
              푸르름이 가득한 곳에 자리를 잡습니다.
              <br />
              <br />
              일이 바빠 멀리 나가지 못하는 날에는 베란다나 옥상까지만 나가도
              좋습니다.
              <br />
              따뜻한 커피 한 잔이 있다면 더 좋습니다.
              <br />
              <br />해 질 무렵, 붉게 물드는 하늘을 눈으로 담습니다.
              <br />
              휴대폰이 아닌 눈으로 자연을 마주하고 나면 나의 일부가 회복되었음을
              느낍니다.
            </p>
          </div>
        </div>
        <div className={styles.dim} ref={highlightDimRef}></div>
      </section>

      <div className={styles['section-logo']}>
        <div className={styles['logo-hexagon']}>
          <span className={styles['logo-hexagon-text01']}>住</span>
          <span className={styles['logo-hexagon-text02']}>LIFE</span>
        </div>
      </div>

      <section className={styles['section-message']}>
        <h3 className="hide">어디에 있든, 자연은 우리 곁에.</h3>
        <p className={styles['message-text01']} ref={messageText01Ref}>
          “Wherever we are, nature is by our side.”
        </p>
        <p className={styles['message-text02']} ref={messageText02Ref}>
          어디에 있든, 자연은 우리 곁에.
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
                experienceListItemRefs.current[1] = el;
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
                experienceListItemRefs.current[2] = el;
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
                experienceListItemRefs.current[3] = el;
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
        </ul>
      </section>
    </div>
  );
};
