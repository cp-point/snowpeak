'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { LongArrow } from '@/components/icons';
import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import { NoticeEvents } from './_components/noticeEvents';
import styles from './page.module.scss';
import { CampfieldGlobal } from './_components/campfieldGlobal';
import { CampfieldReserve } from './_components/campfieldReserve';
import { Faq } from './_components/faq';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Campfield', label: 'Campfield', href: '#' },
  { id: 'CampfieldIntro', label: '캠프필드 소개', href: '#' },
];

const systemData = [
  {
    id: '1',
    title: '스노우피크 에버랜드 캠프필드 스토어',
    desc: '창밖에는 푸른 나무 밑, 잔디 위에 자리한 텐트와 기어.<br/>자연과의 공생이 실현됩니다.',
    src: '/img/campfield/system-01-pc.webp',
    moreLink: '/',
  },
  {
    id: '2',
    title: '스노우피크 카페&다이닝',
    desc: '제철 야채와 과일로 자연의 리듬을 담은 메뉴를 제공합니다.<br/>개방형 아웃도어 다이닝에서 모닥불 앞의 따뜻한 유대감을 느껴보세요.',
    src: '/img/campfield/system-02-pc.webp',
    moreLink: '/',
  },
  {
    id: '3',
    title: '안내 센터',
    desc: '캠핑의 시작부터 끝까지, 필요한 모든 안내를 부담 없이 요청하세요.<br/>기어에 대한 궁금증도 친절하게 도와드립니다.',
    src: '/img/campfield/system-03-pc.webp',
    moreLink: null,
  },
  {
    id: '4',
    title: '공용 시설',
    desc: '편의를 더해주는 공용 시설에서 작은 여유를 누려보세요.<br/>캠핑의 불편함은 줄이고, 머무는 즐거움을 더했습니다.',
    src: '/img/campfield/system-04-pc.webp',
    moreLink: null,
  },
  {
    id: '5',
    title: '안내 센터',
    desc: '캠핑의 시작부터 끝까지, 필요한 모든 안내를 부담 없이 요청하세요.<br/>기어에 대한 궁금증도 친절하게 도와드립니다.',
    src: '/img/campfield/system-05-pc.webp',
    moreLink: null,
  },

  {
    id: '',
    title: '공용 시설',
    desc: '편의를 더해주는 공용 시설에서 작은 여유를 누려보세요.<br/>캠핑의 불편함은 줄이고, 머무는 즐거움을 더했습니다.',
    src: '/img/campfield/system-06-pc.webp',
    moreLink: null,
  },
];

const siteData = [
  {
    id: '1',
    name: 'Camping',
    title: '구획이 없는 캠핑 사이트',
    desc: '스노우피크 캠프필드는 자연스러운 땅의 모습을 살려 사이트를 이용할 수 있도록 캠핑 사이트의 구획을 최대한 나누지 않았습니다.<br/> 덕분에 그날의 풍향이나 기온을 살펴 자유롭게 장소를 정할 수 있고, 스노우피크의 여러 제품을 땅 위에 넓게 펼칠 수 있습니다.<br/>애초에 자연은 내 것과 네 것을 나눌 수 없기에, 선을 지운 곳에는 자연 속에 잠시 머무르는 캠퍼들 간의 유쾌한 대화가 오고 갑니다.',
    srcMob: '/img/campfield/site-01.webp',
    srcPc: '/img/campfield/site-01-pc.webp',
    moreLink: '/',
  },
  {
    id: '2',
    name: 'Auto-Camping',
    title: '자연 속 프라이빗 캠핑',
    desc: '캠프필드 가장 안쪽, 고지대에 자리하고 있는 오토캠핑 구역은 한적한 자연 속에서 프라이빗하게 시간을 보낼 수 있는 구역입니다.<br/>최대 7팀만 입장 가능하여 혼잡함 없이 여유로운 캠핑이 가능하고, 장비가 많아도 편리하게 캠핑을 즐길 수 있습니다.<br/>자연으로 둘러싸인 곳에서, 살짝 거리를 둔 호젓한 시간을 누려보세요.',
    srcMob: '/img/campfield/site-02.webp',
    srcPc: '/img/campfield/site-02-pc.webp',
    moreLink: '/',
  },
  {
    id: '3',
    name: 'Tent Suites',
    title: '빈손 캠핑',
    desc: '‘텐트가 없어서 캠핑을 못 해봤어요.’, ‘진짜 자연 속에서 쉬어보고 싶어요.’ 주변에서 심심찮게 들려오는 목소리들입니다.<br/>우리는 이 목소리를 흘려듣지 않고 스노우피크의 기어를 제공하는 텐트 스위트를 운영합니다. 남녀노소 빈손으로, 가뿐히 다녀가세요.<br/>스노우피크 캠프필드에는 궁금한 기어에 대해 언제든 부담 없이 물어볼 수 있는 스태프가 있습니다.',
    srcMob: '/img/campfield/site-03.webp',
    srcPc: '/img/campfield/site-03-pc.webp',
    moreLink: '/',
  },
  {
    id: '4',
    name: 'Jyubako',
    title: '구마 겐고와의 협업으로 탄생한 쥬바코',
    desc: '계절마다 풍경이 아름다운 곳으로 옮겨 다니며 생활할 수 있는 트레일러 하우스, 쥬바코를 소개합니다.<br/>건축가 구마 겐고와의 협업으로 만들어진 쥬바코에는 여행하는 건물을 만들어 삶에서의 이동성을 되찾고 싶어한 그의 뜻이 담겨있습니다.<br/>편백나무로 제작된 군더더기 없는 집에서 자연을 오롯이 느껴보세요.',
    srcMob: '/img/campfield/site-04.webp',
    srcPc: '/img/campfield/site-04-pc.webp',
    moreLink: '/',
  },
];

const Intro = () => {
  const isPc = useBreakpoint('pc');
  const logoRef = useRef<HTMLDivElement>(null);
  const bg1Ref = useRef<HTMLImageElement>(null);
  const bg2Ref = useRef<HTMLImageElement>(null);
  const section01Ref = useRef<HTMLElement>(null);
  const section01ContentRef = useRef<HTMLDivElement>(null);
  const section01TextRef = useRef<HTMLDivElement>(null);
  const section01DimRef = useRef<HTMLDivElement>(null);
  const section02Text01Ref = useRef<HTMLDivElement>(null);
  const section02Text02Ref = useRef<HTMLDivElement>(null);
  const section03Ref = useRef<HTMLElement>(null);
  const section03ContentRef = useRef<HTMLDivElement>(null);
  const section03TextRef = useRef<HTMLHeadingElement>(null);
  const section03FlowRef = useRef<HTMLDivElement>(null);
  const section03DimRef = useRef<HTMLDivElement>(null);
  const section04TextRef = useRef<HTMLParagraphElement>(null);
  const section04Img01Ref = useRef<HTMLImageElement>(null);
  const section04Img02Ref = useRef<HTMLImageElement>(null);
  const section04Img03Ref = useRef<HTMLImageElement>(null);
  const section06TextRef = useRef<HTMLDivElement>(null);
  const section06Img01Ref = useRef<HTMLImageElement>(null);
  const section06Img02Ref = useRef<HTMLImageElement>(null);
  const section06Img03Ref = useRef<HTMLImageElement>(null);
  const [activeSiteId, setActiveSiteId] = useState(siteData[0].id);
  const [clickBlocked, setClickBlocked] = useState(false);

  const handleClickSite = (id: string) => {
    if (clickBlocked) return;
    setClickBlocked(true);
    setActiveSiteId(id);
    setTimeout(() => {
      setClickBlocked(false);
    }, 1000);
  };

  const fixedBgItems = [
    {
      bgRef: bg1Ref,
      startRef: section01Ref,
    },
    {
      bgRef: bg2Ref,
      startRef: section03Ref,
    },
  ];

  const textMotionItems = [
    section01TextRef,
    section02Text01Ref,
    section02Text02Ref,
    section03TextRef,
    section04TextRef,
    section06TextRef,
  ];

  const scaleMotionItems = [
    section04Img01Ref,
    section04Img02Ref,
    section04Img03Ref,
    section06Img01Ref,
    section06Img02Ref,
    section06Img03Ref,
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
    if (!logoRef.current) return;

    const el = logoRef.current;
    el.style.opacity = '0';
    el.style.transform = 'translateY(100px)';

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.style.opacity = '1';
            target.style.transform = 'translateY(0)';
            target.style.transition = 'all 1s ease-out';
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [logoRef]);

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
          .to(section01DimRef.current, { opacity: 0.7 })
          .fromTo(
            section01ContentRef.current,
            { y: '100vh' },
            { y: '0', duration: 1 },
            '<0.2',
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
          data={breadcrumbData}
          className={styles.breadcrumb}
        />
      </TopArea>
      <MainContainer maxWidth="100vw">
        <div>
          <div className={styles['fixed-container']}>
            <Image
              priority
              src={'/img/campfield/content-bg1-pc.webp'}
              alt="fixed bg 1"
              width={1920}
              height={1080}
              ref={bg1Ref}
            />
            <Image
              src={'/img/campfield/content-bg2-pc.webp'}
              alt="fixed bg 2"
              width={1920}
              height={1080}
              ref={bg2Ref}
            />
          </div>

          <div className={styles['logo-container']}>
            <div className={styles.logo} ref={logoRef}>
              <Image
                priority
                src={'/img/campfield/campfield-logo-pc.webp'}
                alt="logo"
                width={677}
                height={278}
              />
            </div>
          </div>

          <section className={styles.section01} ref={section01Ref}>
            <div
              className={styles['sticky-container']}
              ref={section01ContentRef}
            >
              <div className={styles['sticky-content']} ref={section01TextRef}>
                <span>Snow Peak Campfield</span>
                <h3>
                  가장 좋은 캠핑장이 아닌,
                  <br />
                  가장 가치 있는 플랫폼의 시작을
                  <br />
                  함께 열겠습니다.
                </h3>
                <p>
                  우리는 자연 속에서 머무는 시간을 통해 스노우피크의 철학과
                  가치를 전합니다.
                  <br />
                  <br />
                  스노우피크 에버랜드 캠프필드는 자연이 가진 본래의 모습을
                  최대한 존중하고 <br className="visible-pc" />
                  각자의 고요가 온전히 지켜지는 독립적인 공간 설계로 진정한
                  자연과의 연결을 제안합니다.
                  <br />
                  <br />
                  자연과의 공존, 여백이 주는 사유, 커뮤니티 연결이 녹아든 이
                  공간은 <br className="visible-pc" />
                  지속 가능한 야외 활동의 새로운 시작점이자{' '}
                  <br className="visible-pc" />
                  산업의 미래를 함께 고민하는 플랫폼으로 나아갑니다.
                </p>
              </div>
            </div>
            <div className={styles.dim} ref={section01DimRef}></div>
          </section>

          <section className={styles.section02}>
            <div className={styles['normal-container']}>
              <div
                className={styles['section02-text01']}
                ref={section02Text01Ref}
              >
                <h3>자연과 결을 나란히 합니다.</h3>
                <p>
                  자연 속에 머무는 캠핑의 본질을 지키기 위해 신중히 소재를
                  고르고 방법을 고민하여 <br className="visible-pc" />
                  환경을 해치지 않는 최소한의 개발로 자연과 공존하는 설계를
                  실천합니다.
                </p>
              </div>
              <div className={styles['section02-bg']}></div>
              <div
                className={styles['section02-text02']}
                ref={section02Text02Ref}
              >
                <h3>
                  가장 덜 개발된 공간이
                  <br />
                  가장 안전한 공간이 되도록.
                </h3>
                <p>
                  캠핑은 불편함을 감수하는 고행이 아닙니다.
                  <br />
                  대자연 속에서 안심하며 소중한 추억을 쌓을 수 있도록{' '}
                  <br className="visible-pc" />각 사이트별 최상의 안전과 편의를
                  설계하고 사용자 경험 디자인을 적용했습니다.
                </p>
              </div>
            </div>
          </section>

          <section className={styles.section03} ref={section03Ref}>
            <div
              className={styles['sticky-container']}
              ref={section03ContentRef}
            >
              <div className={styles['sticky-content']} ref={section03TextRef}>
                <h3>
                  캠핑장을 넘어, <br className="visible-mob" />
                  삶의 방식을 나누는 플랫폼
                </h3>
                <p>
                  자연과 사람, 사람과 지역이 이어지는 경험은 하나의 추억이자
                  삶의 가치가 됩니다.
                  <br />
                  스노우피크는 지구상의 모든 존재들이 함께 어우러져 살아가는
                  방식을 배우는 <br className="visible-pc" />
                  플랫폼을 만들어 갑니다.
                </p>
              </div>
            </div>
            <div
              className={styles['section03-flow-wrapper']}
              ref={section03FlowRef}
            >
              <Image
                src={'/img/campfield/flow-01-pc.webp'}
                alt="flow img 1"
                width={317}
                height={356}
                className={styles['section03-flow-img01']}
              />
              <Image
                src={'/img/campfield/flow-02-pc.webp'}
                alt="flow img 2"
                width={309}
                height={325}
                className={styles['section03-flow-img02']}
              />
              <Image
                src={'/img/campfield/flow-03-pc.webp'}
                alt="flow img 3"
                width={348}
                height={393}
                className={styles['section03-flow-img03']}
              />
              <Image
                src={'/img/campfield/flow-04-pc.webp'}
                alt="flow img 4"
                width={309}
                height={325}
                className={styles['section03-flow-img04']}
              />
              <Image
                src={'/img/campfield/flow-05-pc.webp'}
                alt="flow img 5"
                width={309}
                height={325}
                className={styles['section03-flow-img05']}
              />
            </div>
            <div className={styles.dim} ref={section03DimRef}></div>
          </section>

          <section className={styles.section04}>
            <div className={styles['normal-container']}>
              <div className={`${styles['section04-img-box01']} visible-mob`}>
                <Image
                  src={'/img/campfield/scale-01-pc.webp'}
                  alt="section04 scale img 1"
                  width={812}
                  height={853}
                  ref={section04Img01Ref}
                />
              </div>
              <div className={styles['section04-text']} ref={section04TextRef}>
                <h3>
                  불편함은 줄이고,
                  <br />
                  진심을 더해 운영합니다
                </h3>
                <p>
                  예약부터 귀가까지, 머무는 시간 전체가 만족스러운 경험이 되도록{' '}
                  <br className="visible-pc" />
                  여러 번의 검증을 거쳐 유저분들의 하루를 세심히 설계합니다.
                  <br />
                  기술과 사람이 조화를 이루는 시스템으로{' '}
                  <br className="visible-pc" />
                  고급 리조트 이상의 감동을 선사합니다.
                </p>
              </div>
              <div className={styles['section04-scale-wrapper']}>
                <div className={`${styles['section04-img-box01']} visible-pc`}>
                  <Image
                    src={'/img/campfield/scale-01-pc.webp'}
                    alt="section04 scale img 1"
                    width={812}
                    height={853}
                    ref={section04Img01Ref}
                  />
                </div>
                <div className={styles['section04-img-box02']}>
                  <Image
                    src={'/img/campfield/scale-02-pc.webp'}
                    alt="section04 scale img 2"
                    width={528}
                    height={392}
                    ref={section04Img02Ref}
                  />
                </div>
                <div className={styles['section04-img-box03']}>
                  <Image
                    src={'/img/campfield/scale-03-pc.webp'}
                    alt="section04 scale img 3"
                    width={842}
                    height={462}
                    ref={section04Img03Ref}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section05}>
            <div
              className={`${styles['normal-container']} ${styles['section05-container']}`}
            >
              <h3>자연 속에 머무는 방식</h3>
              <div className={styles['section05-site-img-area']}>
                {siteData.map(item => (
                  <button
                    key={item.id}
                    className={`${styles['section05-site-img-item']} ${
                      activeSiteId === item.id ? styles['is-active'] : ''
                    }`}
                    onClick={() => {
                      handleClickSite(item.id);
                    }}
                  >
                    <Image
                      src={isPc ? item.srcPc : item.srcMob}
                      alt={item.title}
                      width={isPc ? 1413 : 765}
                      height={isPc ? 604 : 894}
                    />
                    <span className={styles['section05-item-name']}>
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>
              <div className={styles['section05-site-desc-area']}>
                {siteData.map(item => (
                  <div
                    key={item.id}
                    className={styles['section05-site-desc-item']}
                    style={{ opacity: activeSiteId === item.id ? 1 : 0 }}
                  >
                    <h4>{item.title}</h4>
                    <p dangerouslySetInnerHTML={{ __html: item.desc }} />
                    <Link href={item.moreLink} className={styles['more-link']}>
                      자세히 보기
                      <LongArrow size={isPc ? '4.2rem' : '3.6rem'} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.section06}>
            <div className={styles['normal-container']}>
              <div className={styles['section06-text']} ref={section06TextRef}>
                <div>
                  <h3>자연으로 나아가기</h3>
                  <p>
                    캠프필드에서 진행하고 있는 <br className="visible-mob" />
                    Snow Peak GO 프로그램도 확인해 보세요.
                    <br />
                    자연에서 시간을 보내며, 우리가 자연으로 향해야 하는 이유를
                    직접 경험할 수 있습니다.
                  </p>
                </div>
                <Link href="/" className={styles['more-link']}>
                  자세히 보기
                  <LongArrow size={isPc ? '4.2rem' : '3.6rem'} />
                </Link>
              </div>
              <div className={styles['section06-scale-wrapper']}>
                <div className={styles['section06-img-box01']}>
                  <Image
                    src={'/img/campfield/scale-04-pc.webp'}
                    alt="section04 scale img 1"
                    width={399}
                    height={477}
                    ref={section06Img01Ref}
                  />
                </div>
                <div className={styles['section06-img-box02']}>
                  <Image
                    src={'/img/campfield/scale-05-pc.webp'}
                    alt="section04 scale img 2"
                    width={497}
                    height={635}
                    ref={section06Img02Ref}
                  />
                </div>
                <div className={`${styles['section06-img-box03']} visible-pc`}>
                  <Image
                    src={'/img/campfield/scale-06-pc.webp'}
                    alt="section04 scale img 3"
                    width={335}
                    height={401}
                    ref={section06Img03Ref}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section07}>
            <div className={styles['normal-container']}>
              <h3>자연과 유저를 향한 운영 시스템</h3>
              <div className={styles['section07-system-wrapper']}>
                {systemData.map(item => (
                  <article
                    key={item.id}
                    className={styles['section07-system-item']}
                  >
                    <figure>
                      <div className={styles['section07-item-img-box']}>
                        <Image
                          src={item.src}
                          alt={item.title}
                          width={680}
                          height={420}
                        />
                      </div>
                      <figcaption>
                        <h4>{item.title}</h4>
                        <p dangerouslySetInnerHTML={{ __html: item.desc }} />
                      </figcaption>
                    </figure>
                    {item.moreLink && (
                      <Link
                        href={item.moreLink}
                        className={styles['more-link']}
                      >
                        자세히 보기
                        <LongArrow size={isPc ? '4.2rem' : '3.6rem'} />
                      </Link>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
        <CampfieldReserve />
        <NoticeEvents />
        <Faq />
        <CampfieldGlobal />
      </MainContainer>
    </Main>
  );
};

export default Intro;
