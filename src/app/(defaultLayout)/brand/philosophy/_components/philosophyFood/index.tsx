'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './PhilosophyFood.module.scss';

interface PhilosophyFoodProps {
  onTabChange?: (tab: 'camp' | 'wear' | 'food' | 'life' | 'work') => void;
}

export const PhilosophyFood = ({ onTabChange }: PhilosophyFoodProps) => {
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
  const philosophyContent01LeftImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent01RightImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent02ImgRef = useRef<HTMLImageElement>(null);
  const philosophyContent03RightImgRef = useRef<HTMLImageElement>(null);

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
  ];
  const scaleMotionItems = [
    philosophyContent01LeftImgRef,
    philosophyContent01RightImgRef,
    philosophyContent02ImgRef,
    philosophyContent03RightImgRef,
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
              ? '/img/brand/philosophy/food/food-bg-1-pc.webp'
              : '/img/brand/philosophy/food/food-bg-1.webp'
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
              ? '/img/brand/philosophy/food/food-bg-2-pc.webp'
              : '/img/brand/philosophy/food/food-bg-2.webp'
          }
          alt="fixed bg 2"
          fill
          sizes="100vw"
          ref={bg2Ref}
        />
        <Image
          src={
            isPc
              ? '/img/brand/philosophy/food/food-bg-3-pc.webp'
              : '/img/brand/philosophy/food/food-bg-3.webp'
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
            食
          </div>
          <div
            className={styles['intro-content01-text02']}
            ref={introContent01Text02Ref}
          >
            <div className={styles['intro-content01-text02-text01']}>/FOOD</div>
            <div className={styles['intro-content01-text02-text02']}>먹다</div>
          </div>
        </div>

        <div className={styles['intro-content02']} ref={introContent02Ref}>
          <div
            className={styles['intro-content02-text']}
            ref={introContent02TextRef}
          >
            <p className={styles['intro-content02-text-title']}>Problem</p>
            <p className={styles['intro-content02-text-content']}>
              간단하게 때우는 끼니의
              <br />
              단조로운 맛에 길들여지고 있다.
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
            자연에서 요리를 만들어 먹는 즐거움
          </p>
          <p className={styles['answer-text01-text03']}>
            캠프의 음식은 다릅니다.
            <br />
            평소처럼 요리했는데도 첫 입부터 그 맛이 다르죠. 왜 그런 걸까요?
          </p>
        </div>
      </section>

      <section className={styles['section-mind']} ref={sectionMindRef}>
        <h3 className="hide">맛있을 수밖에 없는 조합</h3>
        <div
          className={styles['mind-sticky-container']}
          ref={mindStickyContainerRef}
        >
          <p className={styles['mind-content']} ref={mindContentRef}>
            재료를 하나씩 살펴봅니다.
            <br />
            싱싱한 채소, 신선한 고기, 갓 지은 밥.
            <br />
            모처럼 밖에 나와있으니 절로 너그러워진 마음.
            <br />
            좋은 날, 좋은 사람들.
            <br />
            맛있을 수밖에 없는 조합입니다.
          </p>
        </div>
        <div
          className={styles['mind-flow-container']}
          ref={mindFlowContainerRef}
        >
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/food/food-mind-1-pc.webp'
                : '/img/brand/philosophy/food/food-mind-1.webp'
            }
            alt="flow img 1"
            width={isPc ? 317 : 268}
            height={isPc ? 356 : 300}
            className={styles['mind-flow-img01']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/food/food-mind-2-pc.webp'
                : '/img/brand/philosophy/food/food-mind-2.webp'
            }
            alt="flow img 2"
            width={isPc ? 309 : 260}
            height={isPc ? 325 : 274}
            className={styles['mind-flow-img02']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/food/food-mind-3-pc.webp'
                : '/img/brand/philosophy/food/food-mind-3.webp'
            }
            alt="flow img 3"
            width={isPc ? 348 : 294}
            height={isPc ? 393 : 330}
            className={styles['mind-flow-img03']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/food/food-mind-4-pc.webp'
                : '/img/brand/philosophy/food/food-mind-4.webp'
            }
            alt="flow img 4"
            width={isPc ? 309 : 262}
            height={isPc ? 325 : 276}
            className={styles['mind-flow-img04']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/food/food-mind-5-pc.webp'
                : '/img/brand/philosophy/food/food-mind-5.webp'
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
        <h3 className="hide">엄선한 키친웨어로 더 맛있게</h3>
        <div className={styles['philosophy-content01']}>
          <div className={styles['philosophy-content01-left']}>
            <div className={styles['philosophy-content01-left-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/food/food-philosophy-1-pc.webp'
                    : '/img/brand/philosophy/food/food-philosophy-1.webp'
                }
                alt="philosophy content 1"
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
                엄선한 키친웨어로 더 맛있게
              </p>
              <p
                className={styles['philosophy-content01-right-text01-content']}
                ref={philosophyContent01RightText01ContentRef}
              >
                모닥불의 강한 열기를 버티며 쉽게 녹슬지 않는 필드 쿠커,
                <br />
                재료를 익히는 동시에 맛도 꽉 잡는 더치오븐.
                <br />
                맛있는 핫샌드위치를 만드는 트라메지노.
                <br />
                <br />
                필드는 물론이고, 집에서도 사용할 수 있는 편리한 요리
                도구들입니다.
                <br />
                스노우피크의 키친웨어는 요리사의 든든한 장비입니다.
              </p>
            </div>

            <div className={styles['philosophy-content01-right-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/food/food-philosophy-2-pc.webp'
                    : '/img/brand/philosophy/food/food-philosophy-2.webp'
                }
                alt="food philosophy 2"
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
                  ? '/img/brand/philosophy/food/food-philosophy-3-pc.webp'
                  : '/img/brand/philosophy/food/food-philosophy-3.webp'
              }
              alt="food philosophy 3"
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
                지역과 제철의 맛
              </p>
              <p
                className={styles['philosophy-content03-left-text']}
                ref={philosophyContent03LeftTextRef}
              >
                동네 슈퍼나 지역 장터에 잠깐 들릅니다.
                <br />갓 수확한 야채, 신선한 계란과 생선 등 그 지역만의 제철
                식재료가 넘칩니다.
                <br />
                식재료의 신선함에 놀라고 있으면 덤으로 맛있는 조리법까지 들을 수
                있습니다.
                <br />
                추운 겨울날, 고구마를 구울 때 물에 적신 키친타월과 호일로 감싸서
                <br />
                굽는 것이 좋다는 팁도 이렇게 알게 되었습니다.
              </p>
            </div>
          </div>
          <div className={styles['philosophy-content03-right']}>
            <div className={styles['philosophy-content03-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/food/food-philosophy-4-pc.webp'
                    : '/img/brand/philosophy/food/food-philosophy-4.webp'
                }
                alt="philosophy content 4"
                fill
                sizes="(max-width: 1200px) 20.1rem, 52.8rem"
                ref={philosophyContent03RightImgRef}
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
              맛있는 음식 한 입에 즐거운 대화 한 입
            </h3>
            <p
              className={styles['highlight-sticky-content-text']}
              ref={highlightContentTextRef}
            >
              음식이 맛있으니 절로 신이 납니다.
              <br />술 한 잔을 주고받거나 따뜻한 커피잔을 쥔 채로 유쾌한 대화를
              나눕니다.
              <br />
              온기 가득한 지금 이 순간을 눈과 마음에 담습니다.
            </p>
          </div>
        </div>
        <div className={styles.dim} ref={highlightDimRef}></div>
      </section>

      <div className={styles['section-logo']}>
        <div className={styles['logo-hexagon']}>
          <span className={styles['logo-hexagon-text01']}>食</span>
          <span className={styles['logo-hexagon-text02']}>FOOD</span>
        </div>
      </div>

      <section className={styles['section-message']}>
        <h3 className="hide">
          좋은 날 좋은 사람과 먹는 맛있는 음식. 오래도록 마음에 남는 행복의 맛.
        </h3>
        <p className={styles['message-text01']} ref={messageText01Ref}>
          “Delicious food, shared with good people on a good day. The flavor of
          happiness that stays with you.”
        </p>
        <p className={styles['message-text02']} ref={messageText02Ref}>
          좋은 날 좋은 사람과 먹는 맛있는 음식. 오래도록 마음에 남는 행복의 맛.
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
                experienceListItemRefs.current[1] = el;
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
                experienceListItemRefs.current[2] = el;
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
                experienceListItemRefs.current[3] = el;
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
                alt="experience img 2"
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
        </ul>
      </section>
    </div>
  );
};
