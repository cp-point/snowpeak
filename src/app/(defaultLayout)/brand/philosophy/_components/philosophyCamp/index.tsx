'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './PhilosophyCamp.module.scss';

interface PhilosophyCampProps {
  onTabChange?: (tab: 'camp' | 'wear' | 'food' | 'life' | 'work') => void;
}

export const PhilosophyCamp = ({ onTabChange }: PhilosophyCampProps) => {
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
    philosophyContent01RightText01TitleRef,
    philosophyContent01RightText01ContentRef,
    philosophyContent03LeftTitleRef,
    philosophyContent03LeftTextRef,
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
              ? '/img/brand/philosophy/camp/camp-bg-1-pc.webp'
              : '/img/brand/philosophy/camp/camp-bg-1.webp'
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
              ? '/img/brand/philosophy/camp/camp-bg-2-pc.webp'
              : '/img/brand/philosophy/camp/camp-bg-2.webp'
          }
          alt="fixed bg 2"
          fill
          sizes="100vw"
          ref={bg2Ref}
        />
        <Image
          src={
            isPc
              ? '/img/brand/philosophy/camp/camp-bg-3-pc.webp'
              : '/img/brand/philosophy/camp/camp-bg-3.webp'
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
            遊
          </div>
          <div
            className={styles['intro-content01-text02']}
            ref={introContent01Text02Ref}
          >
            <div className={styles['intro-content01-text02-text01']}>/CAMP</div>
            <div className={styles['intro-content01-text02-text02']}>
              즐기다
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
              자연에서 멀어진 현대생활
              <br /> 자연이 주는 즐거움을 잊은 채 인간성을 상실한다.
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
            오감으로&nbsp;
            <br className="visible-mob" />
            자연의 풍요로움을 만끽하다.
          </p>
          <p className={styles['answer-text01-text03']}>
            산과 들을 뛰어다니며 흙과 풀냄새를 맡고
            <br />
            나뭇결을 가까이서 보고,&nbsp;
            <br className="visible-mob" />
            바람을 온몸으로 맞아보는 것.
            <br />
            솔방울이나 도토리를 주워 손끝으로 만져보고
            <br />
            낙엽을 밟으며 바스락거리는 소리에&nbsp;
            <br className="visible-mob" />
            즐거워하는 것.
          </p>
        </div>
      </section>

      <section className={styles['section-mind']} ref={sectionMindRef}>
        <h3 className="hide">자연에는 놀거리가 풍부합니다.</h3>
        <div
          className={styles['mind-sticky-container']}
          ref={mindStickyContainerRef}
        >
          <p className={styles['mind-content']} ref={mindContentRef}>
            자연에는 놀거리가 풍부합니다.
            <br />
            다만 자연을 접할 기회가 줄어들고, 인공적인 장난감에 익숙해져&nbsp;
            <br className="visible-pc" />
            자연에서 노는 법을 아는 사람이 많지 않습니다.
            <br />
            야외에서 상상력과 창의력을 발휘하여 노는 일은 무엇과도 바꿀 수 없는
            큰 배움이 됩니다.
            <br />
            <br />
            캠핑은 어른과 아이 모두 자연을 즐기는 놀이입니다.
            <br /> 자연 속에서 놀며 ‘살아갈 힘’을 되찾는 것, 그것이 캠핑의
            매력입니다.
          </p>
        </div>
        <div
          className={styles['mind-flow-container']}
          ref={mindFlowContainerRef}
        >
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/camp/camp-mind-1-pc.webp'
                : '/img/brand/philosophy/camp/camp-mind-1.webp'
            }
            alt="flow img 1"
            width={isPc ? 317 : 268}
            height={isPc ? 356 : 300}
            className={styles['mind-flow-img01']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/camp/camp-mind-2-pc.webp'
                : '/img/brand/philosophy/camp/camp-mind-2.webp'
            }
            alt="flow img 2"
            width={isPc ? 309 : 260}
            height={isPc ? 325 : 274}
            className={styles['mind-flow-img02']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/camp/camp-mind-3-pc.webp'
                : '/img/brand/philosophy/camp/camp-mind-3.webp'
            }
            alt="flow img 3"
            width={isPc ? 348 : 294}
            height={isPc ? 393 : 330}
            className={styles['mind-flow-img03']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/camp/camp-mind-4-pc.webp'
                : '/img/brand/philosophy/camp/camp-mind-4.webp'
            }
            alt="flow img 4"
            width={isPc ? 309 : 262}
            height={isPc ? 325 : 276}
            className={styles['mind-flow-img04']}
          />
          <Image
            src={
              isPc
                ? '/img/brand/philosophy/camp/camp-mind-5-pc.webp'
                : '/img/brand/philosophy/camp/camp-mind-5.webp'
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
        <h3 className="hide">캠프에서는 모두가 하나</h3>
        <div className={styles['philosophy-content01']}>
          <div className={styles['philosophy-content01-left']}>
            <div className={styles['philosophy-content01-left-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/camp/camp-philosophy-1-pc.webp'
                    : '/img/brand/philosophy/camp/camp-philosophy-1.webp'
                }
                alt="camp philosophy 1"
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
                캠프에서는 모두가 하나
              </p>
              <p
                className={styles['philosophy-content01-right-text01-content']}
                ref={philosophyContent01RightText01ContentRef}
              >
                아이들은 나이가 달라도 자연스럽게 한데 모입니다.
                <br />
                서로 따르고 이끌며 새로운 놀이를 시작합니다.
                <br />
                <br />
                어른도 마찬가지입니다.
                <br />
                도시에서는 이웃과 좀처럼 교류가 없지만,
                <br />
                캠핑에서 만난 이웃과는 눈인사와 음식을 나누고, 소소한 대화를
                주고받습니다.
                <br />
                <br />
                자연 속에서 우리는 조금 더 느긋하고 편안해집니다.
              </p>
            </div>

            <div className={styles['philosophy-content01-right-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/camp/camp-philosophy-2-pc.webp'
                    : '/img/brand/philosophy/camp/camp-philosophy-2.webp'
                }
                alt="camp philosophy 2"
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
                  ? '/img/brand/philosophy/camp/camp-philosophy-3-pc.webp'
                  : '/img/brand/philosophy/camp/camp-philosophy-3.webp'
              }
              alt="camp philosophy 3"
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
                캠프는 아이를 자라게 한다
              </p>
              <p
                className={styles['philosophy-content03-left-text']}
                ref={philosophyContent03LeftTextRef}
              >
                딱정벌레, 사마귀, 지렁이, 메뚜기, 도마뱀.&nbsp;
                <br />
                아이들은 게임에서는 결코 만날 수 없었던 ‘진짜 몬스터’를&nbsp;
                <br className="visible-pc" />
                자연 속에서 발견합니다.
                <br />
                “얘는 왜 이렇게 생겼어?”,&nbsp;
                <br className="visible-mob" />
                “얘는 왜 날개가 있어?”
                <br />
                끝없는 물음표와 함께 자기만의 생각을 펼칩니다.
              </p>
            </div>
          </div>
          <div className={styles['philosophy-content03-right']}>
            <div className={styles['philosophy-content03-img-box']}>
              <Image
                src={
                  isPc
                    ? '/img/brand/philosophy/camp/camp-philosophy-4-pc.webp'
                    : '/img/brand/philosophy/camp/camp-philosophy-4.webp'
                }
                alt="camp philosophy 4"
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
                    ? '/img/brand/philosophy/camp/camp-philosophy-5-pc.webp'
                    : '/img/brand/philosophy/camp/camp-philosophy-5.webp'
                }
                alt="camp philosophy 5"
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
                놀다 지쳐 텐트에서 잠이 들 때도 신기한 일들은 끊이질 않습니다.
                <br />
                멀리서 들려오는 들짐승의 울음소리와 바람에 춤추는 나뭇잎 소리가
                <br />
                귓가에 맴돕니다. 아이는 자연의 풍요를 느끼며 곤히 잠듭니다.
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
                    ? '/img/brand/philosophy/camp/camp-philosophy-6-pc.webp'
                    : '/img/brand/philosophy/camp/camp-philosophy-6.webp'
                }
                alt="camp philosophy 6"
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
              해가 지면 어른의 시간이 시작된다
            </h3>
            <p
              className={styles['highlight-sticky-content-text']}
              ref={highlightContentTextRef}
            >
              아이들을 재우고 나면, 어른의 시간입니다.
              <br />
              흔들리는 불꽃을 지긋이 바라보기도 하고, 술 한 잔 기울이며&nbsp;
              <br className="visible-pc" />
              요즘 사는 이야기부터 오래된 꿈까지 다양한 이야기를 나눕니다.
              <br /> 왜 감춰두었던 속마음이나 잊고 지낸 기억들까지 꺼내고
              싶어질까요?
            </p>
          </div>
        </div>
        <div className={styles.dim} ref={highlightDimRef}></div>
      </section>

      <div className={styles['section-logo']}>
        <div className={styles['logo-hexagon']}>
          <span className={styles['logo-hexagon-text01']}>遊</span>
          <span className={styles['logo-hexagon-text02']}>CAMP</span>
        </div>
      </div>

      <section className={styles['section-message']}>
        <h3 className="hide">
          산을 오르고, 들판을 거닐고, 대지 위에서 잠을 청한다.
        </h3>
        <p className={styles['message-text01']} ref={messageText01Ref}>
          “Climb the mountains, walk the fields, and sleep on the earth. <br />
          Feel the joy of realizing I am a part of nature.”
        </p>
        <p className={styles['message-text02']} ref={messageText02Ref}>
          산을 오르고, 들판을 거닐고, 대지 위에서 잠을 청한다.
          <br />
          나는 자연의 일부임을 기쁘게 깨닫는다.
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
                handleExperienceItemClick('wear');
              }}
            >
              <Image
                src="/img/brand/philosophy/philosophy-exp-wear-pc.webp"
                alt="experience img 1"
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
                experienceListItemRefs.current[1] = el;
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
                experienceListItemRefs.current[2] = el;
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
                experienceListItemRefs.current[3] = el;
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
        </ul>
      </section>
    </div>
  );
};
