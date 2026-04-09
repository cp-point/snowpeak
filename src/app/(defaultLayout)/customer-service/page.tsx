'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { LongArrow, MapIcon, PhoneIcon, TimeIcon } from '@/components/icons';
import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useScaleMotion from '@/libs/hooks/useScaleMotion';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';
import { CustomerServiceContentHeader } from './_components/customerServiceContentHeader';
import { CustomerServiceContentHeaderHeading } from './_components/customerServiceContentHeader/CustomerServiceContentHeaderHeading.ui';
import { CustomerServiceContentHeaderLeft } from './_components/customerServiceContentHeader/CustomerServiceContentHeaderLeft.ui';
import { CustomerServiceInfoList } from './_components/customerServiceInfoList';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'customer-service', label: '유저 서비스', href: '#' },
  { id: 'warranty', label: '영구보증', href: '#' },
];

// 롤링배너 더미 이미지
const images = [
  '/img/customerService/rolling-img01-pc.webp',
  '/img/customerService/rolling-img02-pc.webp',
  '/img/customerService/rolling-img03-pc.webp',
  '/img/customerService/rolling-img04-pc.webp',
  '/img/customerService/rolling-img05-pc.webp',
  '/img/customerService/rolling-img06-pc.webp',
];

const CustomerService = () => {
  const isPc = useBreakpoint('pc');
  const bg1Ref = useRef<HTMLImageElement>(null);
  const sectionIntroRef = useRef<HTMLElement>(null);
  const sectionIntroContentRef = useRef<HTMLDivElement>(null);
  const section01TextRef = useRef<HTMLParagraphElement>(null);
  const section01DimRef = useRef<HTMLDivElement>(null);
  const section02Text01Ref = useRef<HTMLDivElement>(null);
  const section02Text02Ref = useRef<HTMLDivElement>(null);
  const section03ImgRef = useRef<HTMLImageElement>(null);
  const section02Text03Ref = useRef<HTMLDivElement>(null);
  const section02Text04Ref = useRef<HTMLDivElement>(null);
  const section04ImgRef = useRef<HTMLImageElement>(null);
  const rollingRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [isOpenDamageExampleDialog, setIsOpenDamageExampleDialog] =
    useState(false);
  const [isOpenRepairFeeGuide, setIsOpenRepairFeeGuide] = useState(false);

  const imageCount = images.length;

  const duplicationFactor = imageCount <= 2 ? 8 : imageCount <= 5 ? 6 : 5;
  const rollingImages = Array.from({ length: duplicationFactor }).flatMap(
    () => images,
  );

  useEffect(() => {
    const el = rollingRef.current;
    if (!el) return;

    const speed = 120;
    const totalDistance = el.scrollWidth;
    const duration = totalDistance / speed;
    const x = -totalDistance / 2;

    const tween = gsap.fromTo(
      el,
      { x: 0 },
      {
        x,
        duration,
        ease: 'none',
        repeat: -1,
      },
    );

    tweenRef.current = tween;

    return () => {
      tween.kill();
    };
  }, [isPc, duplicationFactor]);

  const fixedBgItems = [
    {
      bgRef: bg1Ref,
      startRef: sectionIntroRef,
    },
  ];
  const textMotionItems = [
    section01TextRef,
    section02Text01Ref,
    section02Text02Ref,
    section02Text03Ref,
    section02Text04Ref,
  ];

  const scaleMotionItems = [section03ImgRef, section04ImgRef];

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
            trigger: sectionIntroRef.current,
            start: 'top top',
            end: '+=200%',
            scrub: true,
            pin: true,
            anticipatePin: 1,
            toggleActions: 'play none none none',
          },
        });

        section01Timeline01
          .to(sectionIntroContentRef.current, { y: '-100vh' })
          .to(section01DimRef.current, { opacity: 0.7, duration: 1 }, '<')
          .fromTo(
            sectionIntroContentRef.current,
            { y: '100vh' },
            { y: '0', duration: 1 },
            '<',
          );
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

  useEffect(() => {
    const el = rollingRef.current;
    if (!el) return;

    const totalWidth = el.scrollWidth / 2;

    const tween = gsap.fromTo(
      el,
      { x: 0 },
      {
        x: -totalWidth,
        duration: 50,
        ease: 'none',
        repeat: -1,
      },
    );

    tweenRef.current = tween;

    return () => {
      tween.kill();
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
        <div className={styles['fixed-container']}>
          <Image
            src={
              isPc
                ? '/img/customerService/bg01-pc.webp'
                : '/img/customerService/bg01.webp'
            }
            width={isPc ? 1920 : 1125}
            height={isPc ? 800 : 573}
            priority
            alt="fixed bg 1"
            ref={bg1Ref}
          />
        </div>

        <div className={styles['title-wrap']}>
          <h2 className={`${styles.title} visible-pc`}>영구보증</h2>
          <Link href="/" className={styles['btn-warranty']}>
            바로 접수 하기 <LongArrow size={isPc ? '4.2rem' : '3.6rem'} />
          </Link>
        </div>

        <section className={styles['section-intro']} ref={sectionIntroRef}>
          <div
            className={styles['sticky-container']}
            ref={sectionIntroContentRef}
          >
            <div className={styles['intro-content']}>
              <p ref={section01TextRef} className={styles['intro-text']}>
                평생을 함께 합니다.
              </p>
            </div>
          </div>
          <div className={styles.dim} ref={section01DimRef}></div>
        </section>

        <section className={styles['section-01']}>
          <div className={styles['section-01-bg']}>
            <Image
              src={
                isPc
                  ? '/img/customerService/bg02-pc.webp'
                  : '/img/customerService/bg02.webp'
              }
              alt="section 01 bg"
              width={isPc ? 3840 : 1251}
              height={isPc ? 1600 : 800}
            />
            <p className={styles['section-01-text']}>
              강한 바람으로 부러진 프레임, <br className="visible-mob" />
              불똥이 튀어 구멍이 생긴 쉘터.
              <br />
              캠핑을 하다 보면 예기치 못한 일로 <br className="visible-mob" />
              제품이 파손될 수 있습니다.
              <br />
              고장이 나면 새것으로 다시 구매하는 사람도{' '}
              <br className="visible-mob" />
              많지만,
              <br className="visible-pc" />
              스노우피크는 물건의 수명이 <br className="visible-mob" />다 할
              때까지 사용하실 수 있도록 <br className="visible-mob" />
              노력 하고 있습니다.
            </p>
          </div>
          <div className={styles['section-01-bg']}>
            <Image
              src={
                isPc
                  ? '/img/customerService/bg03-pc.webp'
                  : '/img/customerService/bg03.webp'
              }
              alt="section 01 bg"
              width={isPc ? 3840 : 1251}
              height={isPc ? 1600 : 800}
            />
            <p className={styles['section-01-text']}>
              그 도구와 지금까지 함께한 시간, <br className="visible-mob" />
              앞으로 함께할 시간을 모두 생각해서
              <br />
              애정을 가지고 도구에 쌓이는 추억들을{' '}
              <br className="visible-mob" />
              소중히 여겨주셨으면 합니다.
              <br />
              고장이 나면 새로 사는 것이 아니라 <br className="visible-mob" />
              고쳐서 다시 사용할 수 있도록
              <br />
              물건에 문제가 생겼을 때 <br className="visible-mob" />
              고쳐서 다시 사용하시길 바랍니다.
            </p>
          </div>
        </section>

        <section className={styles.section02}>
          <div className={styles['section-02-container']}>
            <div
              className={styles['section02-text01']}
              ref={section02Text01Ref}
            >
              <h3>“다음 캠핑에 가져갈 수 있을까요?”</h3>
              <p>
                수리를 맡기실 때 걱정 어린 질문을 <br className="visible-mob" />
                많이 하십니다.
              </p>
            </div>
            <div className={styles['section02-bg01']}></div>
            <div
              className={styles['section02-text02']}
              ref={section02Text02Ref}
            >
              <h3>
                다음 캠핑에도 가져가실 수 있도록 <br />
                신속하게 수리합니다.
              </h3>
              <p>
                유저 서비스의 전문성 만큼 중요하게 생각하는 것은 수리의 소요
                기간입니다.
                <br />
                다음 캠핑에서도 문제없이 사용하실 수 있도록 최선을 다하겠습니다.
                <br />
                캠퍼로서 고객님의 마음을 알기에 신속하게 수리하여
                돌려드리겠습니다.
              </p>
            </div>
            <div className={styles['section-02-img-wrap']}>
              <Image
                src="/img/customerService/scale-img01-pc.webp"
                alt="section 02 scale img"
                width={700}
                height={800}
                ref={section03ImgRef}
              />
            </div>
            <div className={styles['section02-bg02']}>
              <div
                ref={section02Text03Ref}
                className={styles['section02-bg02-text']}
              >
                <h3>
                  오랜 시간 함께해 온 제품
                  <br />
                  나의 손때로 인한 흔적과 추억
                </h3>
                <p>
                  처음 샀을 때 빛나던 장비 모습, 이젠 나의 흔적과 추억이 자리
                  잡았습니다.
                </p>
              </div>
            </div>
            <div
              className={styles['section02-text04']}
              ref={section02Text04Ref}
            >
              <p>
                캠핑장에서 떨어뜨려 생긴 흠집, <br />
                아이가 신기해하며 신나게 들고 다니다{' '}
                <br className="visible-mob" />
                나무에 긁힌 흠집.
                <br />
                하나씩 그 흠집들을 매만져 보면 <br className="visible-mob" />
                그때가 떠오릅니다.
                <br />
                <br />
                새것보다 흠집 하나하나 함께 지내온 세월이{' '}
                <br className="visible-mob" />더 가치 있고,{' '}
                <br className="visible-pc" />
                그 세월의 가치를 스노우피크는 알고 있습니다.
                <br />
                <br />
                오랫동안 사용해 온 제품과 <br className="visible-mob" />
                함께 보낸 시간 덕분에 <br className="visible-pc" />
                저절로 애착이 생깁니다.
                <br />
                <br />
                내 손에 길들여가는 시간. <br />
                스노우피크가 유저분들에게 만들어드리고 싶은
                <br />
                바로 그 소중한 시간입니다.
              </p>
            </div>
            <div className={styles['section-02-img02-wrap']}>
              <Image
                src="/img/customerService/scale-img02-pc.webp"
                alt="section 02 scale img"
                width={700}
                height={800}
                ref={section04ImgRef}
              />
            </div>
          </div>
        </section>

        <section className={styles.section03}>
          <div className={styles['section03-rolling-wrapper']}>
            <div className={styles.rolling} ref={rollingRef}>
              {rollingImages.map((src, index) => (
                <div key={index} className={styles['rolling-item']}>
                  <Image
                    src={src}
                    alt="section 03 rolling img"
                    width={652}
                    height={652}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles['user-service-guide']}>
          <h3 className={styles['guide-title']}>유저 서비스 안내</h3>
          <div className={styles['guide-content']}>
            <ul className={styles['guide-list']}>
              <li className={styles['guide-item']}>
                <span>Step</span>
                <div>01</div>
                <p>접수</p>
              </li>
              <li className={styles['guide-item']}>
                <span>Step</span>
                <div>02</div>
                <p>접수 내용 확인</p>
              </li>
              <li className={styles['guide-item']}>
                <span>Step</span>
                <div>03</div>
                <p>수리 진행</p>
              </li>
              <li className={styles['guide-item']}>
                <span>Step</span>
                <div>04</div>
                <p>완료 안내</p>
              </li>
              <li className={styles['guide-item']}>
                <span>Step</span>
                <div>05</div>
                <p>제품 발송</p>
              </li>
            </ul>
            {isPc ? (
              <ul className={styles['guide-detail-list']}>
                <li className={styles['guide-detail-item']}>
                  <div className={styles['guide-step']}>
                    <span>Step</span>
                    <div className={styles['guide-num']}>01</div>
                  </div>
                  <div className={styles['guide-detail-content']}>
                    <h4 className={styles['guide-detail-title']}>
                      유저 서비스 접수
                    </h4>
                    <p className={styles['guide-detail-desc']}>
                      수리가 필요한 제품에 대해 접수를 진행해 주세요.
                      <br />
                      접수 시 손상이나 파손된 시점의 정보와 함께 사진을 첨부해
                      주시면 보다 상세한 안내가 가능합니다.
                      <br />
                      접수된 사항을 기반으로 이후 진행 방법에 대한 안내를 드릴
                      예정이며, 접수 이후 14일이 경과된 경우 해당 접수는 자동
                      종료됩니다.
                      <br />
                      <strong className={styles['guide-detail-desc-strong']}>
                        ※ A/S 불가한 항목을 확인해 주세요.
                      </strong>
                      텐트, 쉘터 등의 클리닝, 심 테이프 및 심실링 처리, 방수처리
                      (사용설명서 참조)
                      <br />
                      캠핑매트의 내부 폼 및 주입구 파손 <br />
                      천연소재 제품의 관리 부주의(열, 수분, 이염)에 따른 손상
                    </p>
                    <button
                      className={styles['guide-detail-btn']}
                      onClick={() => {
                        setIsOpenDamageExampleDialog(true);
                      }}
                    >
                      접수 가능한 손상/파손 예시 보기
                    </button>
                  </div>
                </li>
                <li className={styles['guide-detail-item']}>
                  <div className={styles['guide-step']}>
                    <span>Step</span>
                    <div className={styles['guide-num']}>02</div>
                  </div>
                  <div className={styles['guide-detail-content']}>
                    <h4 className={styles['guide-detail-title']}>
                      접수 내용 확인
                    </h4>
                    <p className={styles['guide-detail-desc']}>
                      발송 요청을 받으신 경우 선불 택배로 제품을 발송해 주세요.
                      (착불 발송 안내의 경우는 제외)
                      <br />
                      상품 발송 시 접수자 명으로 기재하여 발송해 주세요.
                      <br />
                      <strong>
                        A/S 입고량에 따라 제품 확인까지 소요 기간이 다를 수 있는
                        점 양해 부탁드립니다.
                      </strong>
                    </p>
                  </div>
                </li>
                <li className={styles['guide-detail-item']}>
                  <div className={styles['guide-step']}>
                    <span>Step</span>
                    <div className={styles['guide-num']}>03</div>
                  </div>
                  <div className={styles['guide-detail-content']}>
                    <h4 className={styles['guide-detail-title']}>수리 진행</h4>
                    <p className={styles['guide-detail-desc']}>
                      제품이 입고되면 순차적으로 수리가 진행되며, 제품 상태 및
                      수리 의뢰 내용을 확인하여 견적 등의 안내가 발송됩니다.
                      <br />
                      <strong>
                        자세한 진행 현황은 마이페이지의{' '}
                        <Link
                          href="#"
                          className={styles['user-service-status-link']}
                        >
                          유저 서비스 현황
                        </Link>{' '}
                        화면에서 확인할 수 있습니다.
                      </strong>
                    </p>
                    <button
                      className={styles['guide-detail-btn']}
                      onClick={() => {
                        setIsOpenRepairFeeGuide(true);
                      }}
                    >
                      수리 비용 안내 보기
                    </button>
                  </div>
                </li>
                <li className={styles['guide-detail-item']}>
                  <div className={styles['guide-step']}>
                    <span>Step</span>
                    <div className={styles['guide-num']}>04</div>
                  </div>
                  <div className={styles['guide-detail-content']}>
                    <h4 className={styles['guide-detail-title']}>완료 안내</h4>
                    <p className={styles['guide-detail-desc']}>
                      수리 비용 결제가 완료되면 A/S 완료 안내가 진행되고, 수리된
                      제품을 순차적으로 발송합니다.
                    </p>
                  </div>
                </li>
                <li className={styles['guide-detail-item']}>
                  <div className={styles['guide-step']}>
                    <span>Step</span>
                    <div className={styles['guide-num']}>05</div>
                  </div>
                  <div className={styles['guide-detail-content']}>
                    <h4 className={styles['guide-detail-title']}>제품 발송</h4>
                    <p className={styles['guide-detail-desc']}>
                      제품이 도착하면 실사용 전에 반드시 의뢰하신 사항이 잘
                      수리되었는지 안전한 공간에서 확인해 주세요.
                    </p>
                  </div>
                </li>
              </ul>
            ) : (
              <div className={styles['guide-detail-list']}>
                <Swiper>
                  <SwiperSlide className={styles['guide-detail-slide']}>
                    <div className={styles['guide-detail-item']}>
                      <div className={styles['guide-step']}>
                        <span>Step</span>
                        <div className={styles['guide-num']}>01</div>
                      </div>
                      <div className={styles['guide-detail-content']}>
                        <h4 className={styles['guide-detail-title']}>
                          유저 서비스 접수
                        </h4>
                        <p className={styles['guide-detail-desc']}>
                          수리가 필요한 제품에 대해 접수를 진행해 주세요.
                          <br />
                          접수 시 손상이나 파손된 시점의 정보와 함께 사진을
                          첨부해 주시면 보다 상세한 안내가 가능합니다.
                          <br />
                          접수된 사항을 기반으로 이후 진행 방법에 대한 안내를
                          드릴 예정이며, 접수 이후 14일이 경과된 경우 해당
                          접수는 자동 종료됩니다.
                          <br />
                          <strong
                            className={styles['guide-detail-desc-strong']}
                          >
                            ※ A/S 불가한 항목을 확인해 주세요.
                          </strong>
                          텐트, 쉘터 등의 클리닝, 심 테이프 및 심실링 처리,
                          방수처리 (사용설명서 참조)
                          <br />
                          캠핑매트의 내부 폼 및 주입구 파손 <br />
                          천연소재 제품의 관리 부주의(열, 수분, 이염)에 따른
                          손상
                        </p>
                        <button
                          className={styles['guide-detail-btn']}
                          onClick={() => {
                            setIsOpenDamageExampleDialog(true);
                          }}
                        >
                          접수 가능한 손상/파손 예시 보기
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className={styles['guide-detail-slide']}>
                    <div className={styles['guide-detail-item']}>
                      <div className={styles['guide-step']}>
                        <span>Step</span>
                        <div className={styles['guide-num']}>02</div>
                      </div>
                      <div className={styles['guide-detail-content']}>
                        <h4 className={styles['guide-detail-title']}>
                          접수 내용 확인
                        </h4>
                        <p className={styles['guide-detail-desc']}>
                          발송 요청을 받으신 경우 선불 택배로 제품을 발송해
                          주세요. (착불 발송 안내의 경우는 제외)
                          <br />
                          상품 발송 시 접수자 명으로 기재하여 발송해 주세요.
                          <br />
                          <strong>
                            A/S 입고량에 따라 제품 확인까지 소요 기간이 다를 수
                            있는 점 양해 부탁드립니다.
                          </strong>
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className={styles['guide-detail-slide']}>
                    <div className={styles['guide-detail-item']}>
                      <div className={styles['guide-step']}>
                        <span>Step</span>
                        <div className={styles['guide-num']}>03</div>
                      </div>
                      <div className={styles['guide-detail-content']}>
                        <h4 className={styles['guide-detail-title']}>
                          수리 진행
                        </h4>
                        <p className={styles['guide-detail-desc']}>
                          제품이 입고되면 순차적으로 수리가 진행되며, 제품 상태
                          및 수리 의뢰 내용을 확인하여 견적 등의 안내가
                          발송됩니다.
                          <br />
                          <strong>
                            자세한 진행 현황은 마이페이지의{' '}
                            <Link
                              href="#"
                              className={styles['user-service-status-link']}
                            >
                              유저 서비스 현황
                            </Link>{' '}
                            화면에서 확인할 수 있습니다.
                          </strong>
                        </p>
                        <button
                          className={styles['guide-detail-btn']}
                          onClick={() => {
                            setIsOpenRepairFeeGuide(true);
                          }}
                        >
                          수리 비용 안내 보기
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className={styles['guide-detail-slide']}>
                    <div className={styles['guide-detail-item']}>
                      <div className={styles['guide-step']}>
                        <span>Step</span>
                        <div className={styles['guide-num']}>04</div>
                      </div>
                      <div className={styles['guide-detail-content']}>
                        <h4 className={styles['guide-detail-title']}>
                          완료 안내
                        </h4>
                        <p className={styles['guide-detail-desc']}>
                          수리 비용 결제가 완료되면 A/S 완료 안내가 진행되고,
                          수리된 제품을 순차적으로 발송합니다.
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className={styles['guide-detail-slide']}>
                    <div className={styles['guide-detail-item']}>
                      <div className={styles['guide-step']}>
                        <span>Step</span>
                        <div className={styles['guide-num']}>05</div>
                      </div>
                      <div className={styles['guide-detail-content']}>
                        <h4 className={styles['guide-detail-title']}>
                          제품 발송
                        </h4>
                        <p className={styles['guide-detail-desc']}>
                          제품이 도착하면 실사용 전에 반드시 의뢰하신 사항이 잘
                          수리되었는지 안전한 공간에서 확인해 주세요.
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            )}
          </div>

          <div className={styles['guide-button-area']}>
            <Anchor href="/" variant="outline" size="large" block>
              나의 접수 현황
            </Anchor>
            <Anchor href="/" size="large" block>
              바로 접수하기
            </Anchor>
          </div>
          <div className={styles['guide-info-area']}>
            <dl className={styles['guide-info-list']}>
              <div className={styles['guide-info-text-wrap']}>
                <dt>
                  <TimeIcon size="2.6rem" />
                  유저 서비스 운영 시간
                </dt>
                <dd>평일 10:00 ~ 17:00 (주말 및 법정공휴일 휴무)</dd>
              </div>
              <div className={styles['guide-info-text-wrap']}>
                <dt>
                  <PhoneIcon size="2.6rem" />
                  전화 문의
                </dt>
                <dd>02-6203-1266</dd>
              </div>
              <div className={styles['guide-info-text-wrap']}>
                <dt>
                  <MapIcon size="2.6rem" />
                  제품 보내실 곳
                </dt>
                <dd>
                  서울시 양천구 공항대로 602 <br className="visible-mob" />
                  스노우피크 코리아 4층 유저 서비스
                </dd>
              </div>
            </dl>
          </div>

          {/* 접수 가능한 손상/파손 예시 모달 */}
          <Dialog
            open={isOpenDamageExampleDialog}
            onOpenChange={setIsOpenDamageExampleDialog}
          >
            <DialogContent maxWidth={'80rem'}>
              <DialogTitle>손상/파손 예시</DialogTitle>
              <DialogBox>
                <ul className={styles['guide-damage-example-list']}>
                  <li className={styles['guide-damage-example-item']}>
                    <p>텐트/타프</p>
                    <div className={styles['damage-example-img-wrap']}>
                      <Image
                        src="/img/customerService/damage-example01.webp"
                        alt="텐트/타프"
                        width={355}
                        height={240}
                      />
                    </div>
                  </li>
                  <li className={styles['guide-damage-example-item']}>
                    <p>프레임</p>
                    <div className={styles['damage-example-img-wrap']}>
                      <Image
                        src="/img/customerService/damage-example02.webp"
                        alt="프레임"
                        width={355}
                        height={240}
                      />
                    </div>
                  </li>
                  <li className={styles['guide-damage-example-item']}>
                    <p>가스기기 (랜턴, 스토브류)</p>
                    <div className={styles['damage-example-img-wrap']}>
                      <Image
                        src="/img/customerService/damage-example03.webp"
                        alt="가스기기 (랜턴, 스토브류)"
                        width={355}
                        height={240}
                      />
                    </div>
                  </li>
                  <li className={styles['guide-damage-example-item']}>
                    <p>전자기기 (자가보정) 등</p>
                    <div className={styles['damage-example-img-wrap']}>
                      <Image
                        src="/img/customerService/damage-example04.webp"
                        alt="전자기기 (자가보정) 등"
                        width={355}
                        height={240}
                      />
                    </div>
                  </li>
                </ul>
              </DialogBox>
            </DialogContent>
          </Dialog>

          {/* 수리 비용 안내 모달 */}
          <Dialog
            open={isOpenRepairFeeGuide}
            onOpenChange={setIsOpenRepairFeeGuide}
          >
            <DialogContent maxWidth={'68rem'}>
              <DialogTitle>수리 비용 안내</DialogTitle>
              <DialogBox>
                <CustomerServiceContentHeader>
                  <CustomerServiceContentHeaderLeft>
                    <CustomerServiceContentHeaderHeading>
                      프레임 수리
                    </CustomerServiceContentHeaderHeading>
                  </CustomerServiceContentHeaderLeft>
                </CustomerServiceContentHeader>
                <CustomerServiceInfoList
                  columns={1}
                  items={[
                    { label: 'Entry line', value: '5,000원 ~ 19,000원' },
                    { label: 'Standard line', value: '10,000원 ~ 20,000원' },
                    { label: 'Pro. line', value: '12,000원 ~ 25,000원' },
                  ]}
                />
                <div className={styles['repair-fee-guide-notice']}>
                  *1마디 부품 비용
                </div>
                <CustomerServiceContentHeader>
                  <CustomerServiceContentHeaderLeft>
                    <CustomerServiceContentHeaderHeading>
                      스킨 수선
                    </CustomerServiceContentHeaderHeading>
                  </CustomerServiceContentHeaderLeft>
                </CustomerServiceContentHeader>
                <CustomerServiceInfoList
                  columns={1}
                  items={[
                    { label: '봉제 수선 10x10cm', value: '10,000원' },
                    { label: '패치 수선 (개당)', value: '1,000원' },
                  ]}
                />
                <CustomerServiceContentHeader>
                  <CustomerServiceContentHeaderLeft>
                    <CustomerServiceContentHeaderHeading>
                      스토브&랜턴 수리
                    </CustomerServiceContentHeaderHeading>
                  </CustomerServiceContentHeaderLeft>
                </CustomerServiceContentHeader>
                <CustomerServiceInfoList
                  columns={1}
                  items={[
                    {
                      label: 'GL 품번 (스토브)',
                      valueList: [
                        { label: '이그나이터', value: '20,000원 ~ 30,000원' },
                        { label: '제너레이터(가스관)', value: '40,000원' },
                        {
                          label: '노즐 교환, 버너 헤드 클리닝',
                          value: '30,000원 ~',
                        },
                        { label: '기타 부품', value: '상이' },
                      ],
                    },
                    {
                      label: 'GL 품번 (랜턴)',
                      valueList: [
                        { label: '이그나이터', value: '5,000원 ~ 19,000원' },
                        {
                          label: '제너레이터(가스관)',
                          value: '10,000원 ~ 20,000원',
                        },
                        {
                          label: '노즐',
                          value: '12,000원 ~ 25,000원',
                        },
                        { label: '기타 부품', value: '상이' },
                      ],
                    },
                  ]}
                />
                <div className={styles['repair-fee-guide-notice']}>
                  ※ 수리/수선의 각 부품과 부자재의 사양에 따라 가격이 다른 점
                  양해 부탁드립니다.
                </div>
              </DialogBox>
            </DialogContent>
          </Dialog>
        </section>
      </MainContainer>
    </Main>
  );
};

export default CustomerService;
