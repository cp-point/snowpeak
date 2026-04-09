'use client';

import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { DownloadIcon } from '@/components/icons';
import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

import type { ReactNode } from 'react';

const breadcrumbData = [
  {
    id: 'Home',
    label: 'Home',
    href: '/',
  },
  {
    id: 'Business Solution',
    label: 'Business Solution',
    href: '#',
  },
];

const valueData = [
  {
    id: '01',
    title: '01 Creative Idea',
    description: (
      <>
        일상에서 멀리 떨어져서 시점이 바뀐다.
        <br />
        완만한 시간의 흐름이 본질을 생각하는 힌트를 준다.
        <br />
        오피스에서는 느낄 수 없는 바람, 나무, 풀의 향기 <br />
        새나 벌레의 목소리가 주는 압도적인 해방감이
        <br />
        뇌를 자극해 긍정적인 이야기가 오고 갑니다.
      </>
    ),
    image: '/img/businessSolution/value-1-pc.webp',
  },
  {
    id: '02',
    title: '02 Growth',
    description: (
      <>
        새로운 경험은 자신을 새롭게 이해할 수 있는 <br />
        통찰을 선사하며, 이로부터 얻은 자신감은 업무의 <br />
        효율성을 자연스럽게 높여줍니다. 자신에 대한 <br />
        깊은 이해는 일상에 새로운 에너지를 불어넣고,
        <br />
        더욱 열정적으로 업무에 임할 수 있도록 합니다.
      </>
    ),
    image: '/img/businessSolution/value-2-pc.webp',
  },
  {
    id: '03',
    title: '03 Vision Sharing',
    description: (
      <>
        사무실에서의 일상적인 대화에서 벗어나 자연 속에서 <br />
        나누는 깊은 토론은 사회적, 감정적, 인간관계적으로 <br />
        서로에게 따뜻한 영향을 미칩니다. 이런 특별한 환경은 <br />
        진솔한 소통을 촉진하고, 서로를 더 깊이 이해하며, <br />
        관계의 깊이를 더하는 소중한 순간을 선사합니다.
      </>
    ),
    image: '/img/businessSolution/value-3-pc.webp',
  },
  {
    id: '04',
    title: '04 Discovery',
    description: (
      <>
        사무실을 떠나 자연 속에서 느끼는
        <br />
        해방감과 일체감은 서로를 더 깊이 이해할 수 있는
        <br />
        기회를 제공합니다. 이 특별한 시간 동안 우리는
        <br />
        나와 상대방의 새로운 모습을 발견하며,
        <br />
        마음과 마음이 교감하는 소중한 순간을 경험합니다.
      </>
    ),
    image: '/img/businessSolution/value-4-pc.webp',
  },
  {
    id: '05',
    title: '05 Relationality',
    description: (
      <>
        다양한 주체성을 가진 개인들이 함께 교류하면서
        <br />
        서로의 경험과 감정을 함께 나누고 이해하는 과정은
        <br />
        자신만의 고유한 시각과 가치를 되새기게 합니다. 이런
        <br />
        교감의 순간들은 자신을 돌아보는 깊은 통찰을 선사하며,
        <br />
        서로의 차이를 이해하고 존중하는 기회를 제공합니다.
      </>
    ),
    image: '/img/businessSolution/value-5-pc.webp',
  },
  {
    id: '06',
    title: '06 Interaction',
    description: (
      <>
        일상적인 업무 교류를 넘어 자연 속에서의 <br />
        새로운 이벤트를 통해 타부서와의 교류가 깊어지고, <br />
        함께 나누는 특별한 경험이 만들어집니다.
        <br />
        이런 순간들은 서로의 관계를 더욱 따뜻하게 하고,
        <br />
        새로운 의미를 더하는 소중한 기회를 제공합니다.
      </>
    ),
    image: '/img/businessSolution/value-6-pc.webp',
  },
];

export interface ValueItemProps {
  data: {
    id: string;
    title: string;
    description: ReactNode;
    image: string;
  };
}

const ValueItem = ({ data }: ValueItemProps) => {
  return (
    <div className={styles['value-item']}>
      <div className={styles['value-image']}>
        <Image width={444} height={260} src={data.image} alt={data.title} />
      </div>
      <div className={styles['value-content']}>
        <h5 className={styles['value-title']}>{data.title}</h5>
        <p className={styles['value-description']}>{data.description}</p>
      </div>
    </div>
  );
};

const keywordData = [
  {
    id: '01',
    title: '자연에서의 회복',
    description: (
      <>
        인간관계에 오는 외로움,
        <br className="visible-pc" />
        다양한 사회적 이슈로 인한
        <br />
        스트레스를 자연에서 해소합니다.
      </>
    ),
    image: 'keyword-1',
  },
  {
    id: '02',
    title: '팀워크 향상',
    description: (
      <>
        팀원들과의 협력과 논의를 통해 문제를 해결하는 <br />
        다양한 활동을 통해 새로운 경험을 얻습니다.
      </>
    ),
    image: 'keyword-2',
  },
  {
    id: '03',
    title: '기업과 개인의 비전 공유',
    description: (
      <>
        자연 속에서 모닥불에 모여 앉아 대화하며 <br />
        서로 연결되며 팀원과의 소통이 깊어집니다.
      </>
    ),
    image: 'keyword-3',
  },
];

interface KeywordItemProps {
  data: {
    id: string;
    title: string;
    description: ReactNode;
    image: string;
  };
}

const KeywordItem = ({ data }: KeywordItemProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles['keyword-item']}>
      <div className={styles['keyword-image']}>
        <Image
          width={400}
          height={420}
          src={`/img/businessSolution/${data.image}${isPc ? '-pc' : ''}.webp`}
          alt="이미지"
        />
      </div>
      <h5 className={styles['keyword-title']}>{data.title}</h5>
      <p className={styles['keyword-description']}>{data.description}</p>
    </div>
  );
};

const processData = [
  {
    id: '1',
    title: '오리엔테이션',
    description: (
      <>
        아이스브레이킹, 팀 구성, <br />
        행사 안내 등의 오리엔테이션
      </>
    ),
    image: 'process-1',
  },
  {
    id: '2',
    title: '프로그램',
    description: (
      <>
        기업 연수 목적에 맞는
        <br />
        프로그램의 진행
      </>
    ),
    image: 'process-2',
  },
  {
    id: '3',
    title: '필드에서의 식사',
    description: (
      <>
        자연에서 즐기는 식사와 <br />
        자유로운 커뮤니케이션
      </>
    ),
    image: 'process-3',
  },
  {
    id: '4',
    title: '모닥불 토크',
    description: (
      <>
        모닥불에 둘러앉아 소통하며
        <br />
        서로를 이해하는 활동
      </>
    ),
    image: 'process-4',
  },
];

interface ProcessItemProps {
  data: {
    id: string;
    title: string;
    description: ReactNode;
    image: string;
  };
}

const ProcessItem = ({ data }: ProcessItemProps) => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles['process-item']}>
      <div className={styles['process-image']}>
        <Image
          width={isPc ? 320 : 160}
          height={isPc ? 400 : 200}
          src={`/img/businessSolution/${data.image}${isPc ? '-pc' : ''}.webp`}
          alt={data.title}
        />
      </div>
      <div className={styles['process-content']}>
        <h5 className={styles['process-title']}>
          <span className={styles['process-step']}>STEP 0{data.id}</span>
          {data.title}
        </h5>
        <p className={styles['process-description']}>{data.description}</p>
      </div>
    </div>
  );
};

const BusinessSolution = () => {
  const isPc = useBreakpoint('pc');
  const logoRef = useRef<HTMLDivElement>(null);
  const bg1Ref = useRef<HTMLVideoElement>(null);
  const section01Ref = useRef<HTMLElement>(null);
  const section01ContentRef = useRef<HTMLDivElement>(null);
  const section01Text01Ref = useRef<HTMLHeadingElement>(null);
  const section01Text02Ref = useRef<HTMLParagraphElement>(null);
  const section01DimRef = useRef<HTMLDivElement>(null);

  const fixedBgItems = [
    {
      bgRef: bg1Ref,
      startRef: section01Ref,
    },
  ];
  const textMotionItems = [section01Text01Ref, section01Text02Ref];

  useEffect(() => {
    if (!isPc) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        logoRef.current,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 4,
        },
        '<',
      );
    });

    return () => {
      ctx.revert();
    };
  }, [isPc]);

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
    gsap.registerPlugin(ScrollTrigger);

    let pcCtx: gsap.Context | null;
    let moCtx: gsap.Context | null;

    if (isPc) {
      pcCtx = gsap.context(() => {
        const section01Timeline01 = gsap.timeline({
          scrollTrigger: {
            trigger: section01Ref.current,
            start: 'top top',
            end: '+=200%',
            scrub: true,
            pin: true,
            anticipatePin: 1,
            toggleActions: 'play none none none',
          },
        });

        section01Timeline01
          .to(section01DimRef.current, { opacity: 1 })
          .fromTo(
            section01ContentRef.current,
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
      });
    }

    return () => {
      if (pcCtx) pcCtx.revert();
      if (moCtx) moCtx.revert();
    };
  }, [isPc]);

  // key prop을 사용하여 디바이스 변경 시 Swiper 컴포넌트가 자동으로 재마운트됨

  return (
    <Main className={styles.main}>
      <TopArea>
        <TopAreaBreadcrumb
          className={styles.breadcrumb}
          data={breadcrumbData}
        />
      </TopArea>
      <MainContainer maxWidth="100vw">
        <div className={styles['fixed-container']}>
          <video
            src={`/img/businessSolution/video${isPc ? '-pc' : ''}.webm`}
            autoPlay
            muted
            loop
            playsInline
            className={styles.video}
            ref={bg1Ref}
          />
        </div>

        <div className={styles.logo} ref={logoRef}>
          <Image
            width={417}
            height={100}
            src="/img/businessSolution/snowpeak-logo.webp"
            alt="snow peak"
          />
        </div>

        <section className={styles.section01} ref={section01Ref}>
          <div className={styles['sticky-container']} ref={section01ContentRef}>
            <div className={styles['sticky-content']}>
              <span>Snow Peak Business Solution</span>
              <h3 ref={section01Text01Ref}>
                자연 속에서 <br className="visible-mob" />
                새로운 관계로 나아가는 <br className={styles['text-break']} />
                기업 교육 프로그램
              </h3>
              <p ref={section01Text02Ref}>
                자연과 함께 우리가 되어가는 과정 <br />
                일상에서 잃어버린 것을 다시 찾기 위해 <br />
                사람과 함께하는 기쁨과 하늘과 바람,{' '}
                <br className="visible-mob" />
                햇빛을 온몸으로 느끼는 풍요를.
                <br />
                자연에서의 시간을 해결책으로 제안합니다.
                <br />
                <br />
                동료와 더 가까워지고, 팀이 하나가 될 때,
                <br />
                푸른 하늘 밑 산뜻한 공기를 들이마시며{' '}
                <br className="visible-mob" />
                함께 웃을 때, <br className="visible-pc" />
                모닥불의 힘을 빌려 <br className="visible-mob" />
                마음속 진심을 털어놓을 때,
                <br />
                우리는 연결됩니다.
              </p>
            </div>
          </div>
          <div className={styles.dim} ref={section01DimRef}></div>
        </section>
      </MainContainer>

      <div className={styles['section-container']}>
        <MainContainer maxWidth="140rem">
          <section className={clsx(styles.section, styles['section-1'])}>
            <h4 className={styles['section-title']}>
              Message
              <span className={styles.separator} />
              <br className="visible-mob" />
              The Snow Peak Way
            </h4>
            <div className={styles.message}>
              <div className={styles['message-content']}>
                <div className={styles['message-item']}>
                  <h5 className={styles['message-title']}>
                    자연 속에서 더 나은 결정을 찾습니다.
                  </h5>
                  <p className={styles['message-description']}>
                    스노우피크의 사명은 자연과 연결되는 순간을 제안하여 더 많은
                    사람들에게 인간다운 시간을 되찾아주는 것입니다.{' '}
                    <br className="visible-mob" /> 이는 개인뿐만 아니라
                    비즈니스에도 꼭 필요한 가치라고 믿습니다.
                    <br />
                    <br />
                    우리 사무실은 대자연의 한가운데에 자리하여 모든 스태프들이
                    아름다운 일몰과 새 울음, 빗소리를 들으며 일하고 있습니다. 저
                    역시 중요한 결정을 앞두고서는 자연 속에서 캠핑을 하며 머리를
                    맑게 하고, 결정을 내립니다. <br className="visible-mob" />이
                    방식이 효과적이라는 것은 스노우피크의 성장이 증명하고
                    있습니다.
                    <br />
                    <br />
                    스노우피크는 도시의 빌딩 숲속 기업들에게 자연과 진정으로
                    연결되는 경험을 제공하고 싶습니다.{' '}
                    <br className="visible-mob" />
                    앞으로 우리가 해야할 일이 많습니다.
                  </p>
                </div>
                <div className={styles['message-item']}>
                  <h5 className={styles['message-title']}>
                    자연 속에서 진정한 한 팀이 됩니다.
                  </h5>
                  <p className={styles['message-description']}>
                    기술의 발전은 나날이 빨라지고, 인간은 여느 때보다 성실함을
                    기반으로 한 창의력과 주체성을 요구받고 있습니다.{' '}
                    <br className="visible-mob" />
                    프로젝트의 성공을 위해서는 팀이 하나 되어 같은 방향을 향해
                    나아가는 것이 중요합니다. 이를 실현하는 가장 효과적이면서도
                    비용이 적게 드는 방법이 바로 &apos;캠핑&apos;입니다.
                    <br />
                    <br />
                    캠핑이라는 행위는 자연을 통해 인간성을 회복하고 소속감을
                    높이며, 기업 성장의 기반이 되는 다양한 요소를 제안합니다.
                    캠핑 오피스는 일하는 방식의 전환과 생산성 향상, 건강한 조직
                    문화를 위한 해답을 제시합니다.
                    <br />
                    <br />
                    회사의 미래를 고민하고 있다면, 책상 앞이 아닌 자연으로 함께
                    나가보세요. <br />
                    생각보다 가까운 곳에서 진정한 변화가 기다리고 있습니다.
                  </p>
                </div>
              </div>
              <div className={styles['message-image']}>
                <Image
                  width={isPc ? 605 : 343}
                  height={isPc ? 920 : 522}
                  src={`/img/businessSolution/message-1${isPc ? '-pc' : ''}.webp`}
                  alt="산악"
                />
              </div>
            </div>
          </section>

          <section className={clsx(styles.section, styles['section-2'])}>
            <h4 className={styles['section-title']}>
              The Value of <br className="visible-mob" /> Business Solution
            </h4>
            <div className={styles.value}>
              {isPc ? (
                valueData.map(item => <ValueItem key={item.id} data={item} />)
              ) : (
                <Swiper
                  slidesPerView={1.23}
                  spaceBetween={20}
                  slidesOffsetBefore={16}
                  slidesOffsetAfter={16}
                >
                  {valueData.map(item => (
                    <SwiperSlide key={item.id}>
                      <ValueItem data={item} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>
          </section>

          <section className={clsx(styles.section, styles['section-3'])}>
            <h4 className={styles['section-title']}>
              Snow Peak <br className="visible-mob" /> Business Solution
              <span className={styles.separator} />
              <Image
                width={267}
                height={32}
                src="/img/businessSolution/toss-payments-logo.webp"
                alt="toss payments"
                className={styles['toss-logo']}
              />
            </h4>
            <div className={styles.toss}>
              <a
                href="https://www.youtube.com/watch?v=whwM_OYGD2E"
                target="_blank"
                rel="noreferrer"
                className={styles['toss-link']}
              >
                <Image
                  width={isPc ? 1400 : 343}
                  height={isPc ? 520 : 343}
                  src={`/img/businessSolution/toss-1${isPc ? '-pc' : ''}.webp`}
                  alt="toss payments"
                  className={styles['toss-image']}
                />
                <Image
                  width={110}
                  height={110}
                  src="/img/businessSolution/toss-button.webp"
                  alt="button"
                  className={styles['toss-button']}
                />
              </a>
              <p className={styles['toss-description']}>
                &quot;이번 비즈니스 솔루션은 제 마음의 솔루션이기도 했어요.
                <br />
                재택 근무가 많다 보니, 동료들이 실체 없는 메신저 친구처럼 느껴질
                때도 있었거든요.
                <br />
                함께 캠핑을 떠난 것처럼 자연 속에서 고기도 굽고 맥주도 한 잔
                나누며 팀원에게 온전히 집중하니 <br className="visible-pc" />
                어색함이 사라지고, 끊어졌던 연결이 다시 이어진
                기분이었어요.&quot;
              </p>
            </div>
          </section>

          <section className={clsx(styles.section, styles['section-4'])}>
            <h4 className={styles['section-title']}>Keyword Consulting</h4>
            <p className={styles['section-description']}>
              비즈니스 솔루션은 요청사의 핵심 키워드에 따라 컨설팅 되며,{' '}
              <br className="visible-pc" />
              기업 연수를 통해 추구하는 목표를 극대화합니다.
            </p>
            <div className={styles.keyword}>
              {isPc ? (
                keywordData.map(item => (
                  <KeywordItem key={item.id} data={item} />
                ))
              ) : (
                <Swiper
                  slidesPerView={1.23}
                  spaceBetween={20}
                  slidesOffsetBefore={16}
                  slidesOffsetAfter={16}
                >
                  {keywordData.map(item => (
                    <SwiperSlide key={item.id}>
                      <KeywordItem data={item} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>
          </section>

          <section className={clsx(styles.section, styles['section-5'])}>
            <h4 className={styles['section-title']}>Basic Process</h4>
            <p className={styles['section-description']}>
              기업의 니즈에 맞춘 단계별 프로그램을 통해{' '}
              <br className="visible-mob" />
              팀워크를 강화하고, <br className="visible-pc" />
              자연 속에서 깊이 있는 인사이트를 만들어갑니다.
            </p>
            <div className={styles.process}>
              {isPc ? (
                processData.map(item => (
                  <ProcessItem key={item.id} data={item} />
                ))
              ) : (
                <Swiper
                  slidesPerView={1.23}
                  spaceBetween={20}
                  slidesOffsetBefore={16}
                  slidesOffsetAfter={16}
                >
                  {processData.map(item => (
                    <SwiperSlide key={item.id}>
                      <ProcessItem data={item} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>
          </section>
        </MainContainer>
        <section
          className={styles.contact}
          style={{
            backgroundImage: 'url(/img/businessSolution/contact-bg-pc.webp)',
          }}
        >
          <p className={styles['contact-sub-title']}>
            회사와 직원이 연결되는 순간, <br className="visible-mob" />
            관계의 진정한 성장이 시작됩니다.
          </p>
          <h4 className={styles['contact-title']}>
            스노우피크가 찾은
            <br />
            자연에서의 솔루션을 경험해 보세요
          </h4>
          <div className={styles['contact-actions']}>
            <Anchor href="#">제휴/견적 문의</Anchor>
            <Anchor href="#">
              기업용 소개서 다운로드 <DownloadIcon />
            </Anchor>
          </div>
        </section>
      </div>
    </Main>
  );
};

export default BusinessSolution;
