'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

const breadcrumbData = [
  {
    id: 'Home',
    label: 'Home',
    href: '/',
  },
  {
    id: '회사 소개',
    label: '회사 소개',
    href: '',
  },
  {
    id: 'CSV 공유가치창출',
    label: 'CSV 공유가치창출',
    href: '#',
  },
];

const Csv = () => {
  const isPc = useBreakpoint('pc');
  const bg1Ref = useRef<HTMLImageElement>(null);
  const section01Ref = useRef<HTMLElement>(null);
  const section01ContentRef = useRef<HTMLDivElement>(null);
  const section01Text01Ref = useRef<HTMLHeadingElement>(null);
  const section01Text02Ref = useRef<HTMLParagraphElement>(null);
  const section01DimRef = useRef<HTMLDivElement>(null);

  // CSV 섹션들에 대한 ref 추가
  const snowPeakPersonRef = useRef<HTMLElement>(null);
  const productLifeCycleRef = useRef<HTMLElement>(null);
  const connectingSustainabilityRef = useRef<HTMLElement>(null);
  const snowPeakExperienceRef = useRef<HTMLElement>(null);
  const csvInitiativesRef = useRef<HTMLElement>(null);

  // sticky-aside에 대한 ref 추가
  const stickyAsideRef = useRef<HTMLUListElement>(null);

  const fixedBgItems = [
    {
      bgRef: bg1Ref,
      startRef: section01Ref,
    },
  ];
  const textMotionItems = [section01Text01Ref, section01Text02Ref];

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

  // CSV 섹션 활성화를 위한 useEffect 추가
  useEffect(() => {
    const sections = [
      { ref: snowPeakPersonRef, id: 'snowPeakPerson' },
      { ref: productLifeCycleRef, id: 'productLifeCycle' },
      { ref: connectingSustainabilityRef, id: 'connectingSustainability' },
      { ref: snowPeakExperienceRef, id: 'snowPeakExperience' },
      { ref: csvInitiativesRef, id: 'csvInitiatives' },
    ];

    const clearAllActive = () => {
      if (!stickyAsideRef.current) return;
      const buttons = stickyAsideRef.current.querySelectorAll('button');
      buttons.forEach(button => {
        button.classList.remove(styles['is-active']);
      });
    };

    const setActiveButton = (activeId: string | null) => {
      if (!stickyAsideRef.current || !activeId) return;

      clearAllActive();
      const activeButton = stickyAsideRef.current.querySelector(
        `button[data-target="${activeId}"]`,
      );
      if (activeButton) {
        activeButton.classList.add(styles['is-active']);
      }
    };

    // 현재 뷰포트에 가장 많이 보이는 섹션 찾기
    const findMostVisibleSection = () => {
      let maxVisibility = 0;
      let mostVisibleSection = null;

      sections.forEach(({ ref, id }) => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          const viewportHeight = window.innerHeight;

          // 섹션이 뷰포트에 보이는 부분 계산
          const visibleTop = Math.max(0, -rect.top);
          const visibleBottom = Math.min(
            rect.height,
            viewportHeight - rect.top,
          );
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);
          const visibilityRatio = visibleHeight / rect.height;

          // 더 간단한 가시성 체크로 변경
          if (visibilityRatio > 0.3 && visibilityRatio > maxVisibility) {
            maxVisibility = visibilityRatio;
            mostVisibleSection = id;
          }
        }
      });

      return mostVisibleSection;
    };

    // 스크롤 이벤트 핸들러
    const handleScroll = () => {
      // 약간의 지연을 두어 스크롤 성능 개선
      requestAnimationFrame(() => {
        const mostVisible = findMostVisibleSection();
        setActiveButton(mostVisible);
      });
    };

    // 버튼 클릭 이벤트 핸들러
    const handleButtonClick = (e: Event) => {
      const target = e.target as HTMLButtonElement;
      const targetId = target.getAttribute('data-target');

      if (targetId) {
        const targetSection = sections.find(section => section.id === targetId);
        if (targetSection?.ref.current) {
          targetSection.ref.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    };

    // DOM이 준비된 후 이벤트 등록
    const setupEvents = () => {
      // 버튼 클릭 이벤트 등록
      if (stickyAsideRef.current) {
        const buttons = stickyAsideRef.current.querySelectorAll('button');
        buttons.forEach(button => {
          button.addEventListener('click', handleButtonClick);
        });
      }

      // 스크롤 이벤트 등록
      window.addEventListener('scroll', handleScroll, { passive: true });

      // 초기 실행
      setTimeout(() => {
        handleScroll();
      }, 100);
    };

    // 조금 지연 후 실행하여 DOM이 완전히 렌더링된 후 이벤트 등록
    const timer = setTimeout(setupEvents, 100);

    // cleanup을 위해 현재 ref 값을 저장
    const currentStickyAside = stickyAsideRef.current;

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);

      // 버튼 클릭 이벤트 제거
      if (currentStickyAside) {
        const buttons = currentStickyAside.querySelectorAll('button');
        buttons.forEach(button => {
          button.removeEventListener('click', handleButtonClick);
        });
      }
    };
  }, []);

  return (
    <Main className={styles.main}>
      <TopArea>
        <TopAreaBreadcrumb data={breadcrumbData} />
      </TopArea>
      <MainContainer maxWidth="100vw">
        <PageHeader
          style={{
            margin: '0 auto 6rem',
            maxWidth: '140rem',
            padding: '0 var(--main-padding-inline)',
          }}
        >
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>CSV 공유가치창출</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>

        <section className={styles.section01} ref={section01Ref}>
          <div className={styles['sticky-image']}>
            <Image
              src="/img/company/csv/bg-1-pc.webp"
              fill
              priority
              alt="배경"
              ref={bg1Ref}
            />
          </div>
          <div className={styles['sticky-container']} ref={section01ContentRef}>
            <div className={styles['sticky-content']}>
              <h3 ref={section01Text01Ref}>
                한 명이라도 더 인간다움을 회복하는 것.
                <br />
                그것이 바로 스노우피크의 CSV입니다
              </h3>
              <p ref={section01Text02Ref}>
                스노우피크가 생각하는 CSV(Creating Shared Value, 공유가치창출)는
                <br />
                우리의 사명인 &apos;인간성의 회복&apos;이라는 말로 집약됩니다.
                <br />
                <br />
                우리는 인간다움을 되찾은 사람이라면 자연의 소중함을 느끼고
                <br />
                지속 가능한 미래를 스스로 고민할 수 있다고 믿습니다.
                <br />
                <br />
                우리가 제안하는 캠핑과 아웃도어 활동은 지구가 길러온 자연이
                없다면
                <br />
                존재할 수 없는 사업입니다.
                <br />
                <br />
                그렇기에 우리는 제품 제작부터 브랜드 활동까지,
                <br />
                언제나 지속 가능성을 고민하며 더 나은 미래에 힘을 보태고자
                합니다.
              </p>
            </div>
          </div>
          <div className={styles.dim} ref={section01DimRef}></div>
        </section>
      </MainContainer>

      <div className={styles['section-container']}>
        <MainContainer maxWidth="192rem">
          <div className={styles['sticky-area']}>
            <ul className={styles['sticky-aside']} ref={stickyAsideRef}>
              <li>
                <button type="button" data-target="snowPeakPerson">
                  자연과의 공존
                </button>
              </li>
              <li>
                <button type="button" data-target="productLifeCycle">
                  버리지 않고 다시 고쳐 쓰다
                </button>
              </li>
              <li>
                <button type="button" data-target="connectingSustainability">
                  지속가능성
                </button>
              </li>
              <li>
                <button type="button" data-target="snowPeakExperience">
                  인간성의 회복
                </button>
              </li>
              <li>
                <button type="button" data-target="csvInitiatives">
                  CSV에 대한 노력
                </button>
              </li>
            </ul>

            <div className={styles['sticky-wrap']}>
              <section
                id="snowPeakPerson"
                className={styles['csv-section']}
                ref={snowPeakPersonRef}
              >
                <div className={styles['csv-section-img']}>
                  <Image
                    width={1260}
                    height={620}
                    src="/img/company/csv/content-1-pc.webp"
                    alt="이미지"
                  />
                </div>
                <div className={styles['csv-section-content']}>
                  <p className={styles['csv-section-sub-title']}>
                    Snow Peak Person
                  </p>
                  <h3 className={styles['csv-section-title']}>
                    자연과 공존하는 마음
                  </h3>
                  <p className={styles['csv-section-description']}>
                    스노우피크의 직원들은 모두 자연을 사랑하는 캠퍼입니다.
                    <br />
                    <br />
                    자연에는 24시간 불을 밝힐 수 있는 조명이나 에어컨 같은 건
                    없습니다.
                    <br />
                    밤이 되어 어둠이 찾아오면 잠을 자고, 아침 햇살이 비추면 몸을
                    깨웁니다.
                    <br />
                    더우면 나무 그늘을 찾고 추우면 불을 피워 몸을 덥혀가며 가진
                    것만으로도
                    <br />
                    충분하게 자연 속에서의 시간을 보냅니다.
                    <br />
                    <br />
                    자연이 내어주는 것에 맞춰 살아가는 이 원초적인 삶의 감각이,
                    <br />
                    캠퍼에게는 깊이 새겨져 있습니다.
                  </p>
                </div>
              </section>

              <section
                id="productLifeCycle"
                className={styles['csv-section']}
                ref={productLifeCycleRef}
              >
                <div className={styles['csv-section-img']}>
                  <Image
                    width={1260}
                    height={620}
                    src="/img/company/csv/content-2-pc.webp"
                    alt="이미지"
                  />
                </div>
                <div className={styles['csv-section-content']}>
                  <p className={styles['csv-section-sub-title']}>
                    Product Life Cycle
                  </p>
                  <h3 className={styles['csv-section-title']}>
                    버리지 않고 다시 고쳐 사용하다
                  </h3>
                  <p className={styles['csv-section-description']}>
                    스노우피크의 제품은 과할 정도로 성능이 뛰어납니다. <br />
                    <br />
                    불필요한 부품과 디자인을 줄이면서도 내구성이 뛰어난 제품을{' '}
                    <br />
                    만들고 있습니다. 자연에서 사용한 도구에는 추억이 깃들어{' '}
                    <br />
                    시간이 지날수록 애착이 생깁니다. <br />
                    그래서 제품이 고장 나면 새로 구입하기보다는 고쳐서 오래 쓸
                    수 있도록 <br />
                    스노우피크는 모든 제품을 영구 보증하며 보증서 없이
                    판매합니다. <br />
                    <br />
                    제품의 품질에 끝까지 책임지는 일. <br />
                    그것이 제조사의 당연한 자세라고 생각합니다.
                  </p>
                </div>
              </section>

              <section
                id="connectingSustainability"
                className={styles['csv-section']}
                ref={connectingSustainabilityRef}
              >
                <div className={styles['csv-section-img']}>
                  <Image
                    width={1260}
                    height={620}
                    src="/img/company/csv/content-3-pc.webp"
                    alt="이미지"
                  />
                </div>
                <div className={styles['csv-section-content']}>
                  <p className={styles['csv-section-sub-title']}>
                    Connecting Sustainability
                  </p>
                  <h3 className={styles['csv-section-title']}>
                    사람에서 사람으로 이어지는
                    <br />
                    궁극의 지속 가능성
                  </h3>
                  <p className={styles['csv-section-description']}>
                    소중히 사용한 캠핑 장비가 세대를 넘어 아이들 손에 전해지고,{' '}
                    <br />
                    그 아이들이 또 다시 캠핑을 즐기게 됩니다. <br />
                    <br />
                    이렇게 누군가의 추억과 애착은 사람에서 사람으로 이어집니다.
                    <br />
                    부서지면 고쳐 쓰고, 쓸모를 다하면 또 다른 사람에게 물려주어{' '}
                    <br />
                    순환이 계속되는 일. <br />
                    <br />
                    이것이 스노우피크가 생각하는 궁극적인 지속 가능성입니다.
                  </p>
                </div>
              </section>

              <section
                id="snowPeakExperience"
                className={styles['csv-section']}
                ref={snowPeakExperienceRef}
              >
                <div className={styles['csv-section-img']}>
                  <Image
                    width={1260}
                    height={620}
                    src="/img/company/csv/content-4-pc.webp"
                    alt="이미지"
                  />
                </div>
                <div className={styles['csv-section-content']}>
                  <p className={styles['csv-section-sub-title']}>
                    Snow Peak Experience
                  </p>
                  <h3 className={styles['csv-section-title']}>
                    지구라는 필드에서 인간성을 회복하다
                  </h3>
                  <p className={styles['csv-section-description']}>
                    스노우피크의 독창적인 제품을 통해 자연에 깊이 스며들어
                    인간다움을
                    <br />
                    되찾는 경험은 우리가 제품을 통해 꿈꾸는 이상적인 모습입니다.
                    <br />
                    <br />
                    어린 시절 스노우피크의 장비로 부모와 함께 추억을 쌓았던
                    아이들이
                    <br />
                    이제는 부모가 되어 자신의 아이와 함께 자연을 즐기듯이, 자연
                    속에서의
                    <br />
                    기쁨을 알고 다음 세대에 전하는 사람을 더 많이 늘려가고
                    싶습니다.
                    <br />
                    <br />
                    자연이 일깨워주는 깊은 시간의 가치를 전 세계 사람들과
                    나누고자
                    <br />
                    우리는 지구라는 거대한 필드에서 계속해서 노력하겠습니다.
                  </p>
                </div>
              </section>

              <section
                id="csvInitiatives"
                className={styles['csv-section']}
                ref={csvInitiativesRef}
              >
                <div className={styles['csv-section-img']}>
                  <Image
                    width={1260}
                    height={620}
                    src="/img/company/csv/content-5-pc.webp"
                    alt="이미지"
                  />
                </div>
                <div className={styles['csv-section-content']}>
                  <p className={styles['csv-section-sub-title']}>
                    CSV Initiatives
                  </p>
                  <h3 className={styles['csv-section-title']}>
                    공유 가치 창출을 위한 우리의 노력
                  </h3>
                  <ul className={styles['csv-section-list']}>
                    <li>
                      <div className={styles['csv-section-list-image']}>
                        <Image
                          width={440}
                          height={280}
                          src="/img/company/csv/item-1-pc.webp"
                          alt="트리플래닛"
                        />
                      </div>
                      <div className={styles['csv-section-list-content']}>
                        <h4 className={styles['csv-section-list-title']}>
                          숲을 만듭니다.
                        </h4>
                        <p className={styles['csv-section-list-description']}>
                          2018년부터 사회적 기업 트리플래닛과 함께 기부를 포함한
                          <br />
                          환경 보호 캠페인을 펼치며 재난에 취약한 숲을 건강하게
                          가꾸고, <br />
                          화재로 훼손된 전국의 숲 복원에 동참하고 있습니다.
                        </p>
                        <div className={styles['csv-section-list-actions']}>
                          <Anchor
                            variant="outline"
                            target="_blank"
                            href="https://treepla.net/login?back_url=L2JyYW5kbWlzc2lvbg%3D%3D"
                            className={styles['csv-section-list-anchor']}
                          >
                            트리플래닛 바로가기
                          </Anchor>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className={styles['csv-section-list-image']}>
                        <Image
                          width={440}
                          height={280}
                          src="/img/company/csv/item-2-pc.webp"
                          alt="하남시사회복지협의회"
                        />
                      </div>
                      <div className={styles['csv-section-list-content']}>
                        <h4 className={styles['csv-section-list-title']}>
                          따뜻한 사회를 만들어 갑니다.
                        </h4>
                        <p className={styles['csv-section-list-description']}>
                          스노우피크 랜드스테이션 하남에서 생산된 일부
                          베이커리류는 <br />
                          하남시 사회복지협의회와 함께하는 푸드뱅크를 통해{' '}
                          <br />
                          결식 위기의 저소득 취약 계층에게 전달됩니다.
                        </p>
                        <div className={styles['csv-section-list-actions']}>
                          <Anchor
                            variant="outline"
                            target="_blank"
                            href="https://hncsw.or.kr/"
                            className={styles['csv-section-list-anchor']}
                          >
                            하남 푸드 뱅크 바로가기
                          </Anchor>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className={styles['csv-section-list-image']}>
                        <Image
                          width={440}
                          height={280}
                          src="/img/company/csv/item-3-pc.webp"
                          alt="청소년이동쉼터"
                        />
                      </div>
                      <div className={styles['csv-section-list-content']}>
                        <h4 className={styles['csv-section-list-title']}>
                          청소년의 미래를 응원합니다.
                        </h4>
                        <p className={styles['csv-section-list-description']}>
                          2021년부터 서울YMCA와 함께 청소년들이 자연을
                          가까이하고 <br />
                          건강한 아웃도어 문화를 경험할 수 있도록 캠핑 기어와
                          <br />
                          캠핑 프로그램을 지원하고 있습니다.
                        </p>
                        <div className={styles['csv-section-list-actions']}>
                          <Anchor
                            variant="outline"
                            target="_blank"
                            href="https://www.seoulymca.or.kr/"
                            className={styles['csv-section-list-anchor']}
                          >
                            서울 YMCA 바로가기
                          </Anchor>
                          <Anchor
                            variant="outline"
                            target="_blank"
                            href="http://foxstar.or.kr/html/star/"
                            className={styles['csv-section-list-anchor']}
                          >
                            서울시립청소년이동쉼터 바로가기
                          </Anchor>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className={styles['csv-section-list-image']}>
                        <Image
                          width={440}
                          height={280}
                          src="/img/company/csv/item-4-pc.webp"
                          alt="Green Down Project"
                        />
                      </div>
                      <div className={styles['csv-section-list-content']}>
                        <h4 className={styles['csv-section-list-title']}>
                          이산화탄소 배출을 줄입니다.
                        </h4>
                        <p className={styles['csv-section-list-description']}>
                          Green Down Project는 깃털을 재활용하는 순환 구조를
                          확립하고, <br />
                          안정적인 공급 체계를 제공함으로써 이산화탄소 배출을
                          줄이는 <br />
                          활동입니다. 스노우피크는 2019년부터 프로젝트에
                          참가하고 <br />
                          있으며, 재활용 다운을 사용한 상품을 전개하고자 합니다.
                        </p>
                        <div className={styles['csv-section-list-actions']}>
                          <Anchor
                            variant="outline"
                            target="_blank"
                            href="https://www.gdp.or.jp/"
                            className={styles['csv-section-list-anchor']}
                          >
                            Green Down Project 바로가기
                          </Anchor>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </section>
            </div>
          </div>
        </MainContainer>
      </div>
    </Main>
  );
};

export default Csv;
