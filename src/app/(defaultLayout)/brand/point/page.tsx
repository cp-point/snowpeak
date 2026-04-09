'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { PlusIcon } from '@/components/icons';
import { Tabs } from '@/components/tabs';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';
import { Accordion } from './_components/accordion';
import { AccordionContent } from './_components/accordion/AccordionContent.ui';
import { AccordionItem } from './_components/accordion/AccordionItem.ui';
import { AccordionTrigger } from './_components/accordion/AccordionTrigger.ui';
import { PointTermsDialog } from './_components/pointTermsDialog';

const HEADER_PC_HEIGHT = 84;
const HEADER_MOB_HEIGHT = 50;
const TABS_PC_HEIGHT = 70;
const TABS_MOB_HEIGHT = 60;

const faqData = [
  {
    title: '라이프 밸류 포인트(LVpt)란 무엇입니까?',
    content: (
      <>
        제품 구매뿐만 아니라 스노우피크가 운영하는 캠핑장 및 레스토랑, 카페,
        이벤트 참가 등 다양한 체험 서비스를 이용함으로써 적립하는 포인트입니다.
        총 누적 획득 LVpt 포인트가 각각의 랭크 조건에 도달한 시점에서 랭크 업을
        실시합니다.
        <br />* 라이프 밸류 포인트 (단위 : LVpt)
      </>
    ),
  },
  {
    title: '어떻게 하면 등급을 올릴 수 있나요?',
    content: (
      <>
        총 누적 라이프 밸류 포인트에 따라 등급을 판정합니다.
        <br />
        <br />총 누적 라이프 밸류 포인트가 각각의 랭크 조건에 도달한 시점에서
        랭크 업을 합니다. 등급 상향에 필요한 조건은 다음과 같습니다.
        <br />
        <br />· 실버 회원등급 1,000,000 LVpt 적립
        <br /> · 골드 회원등급 2,000,000 LVpt 적립
        <br /> · 플래티넘 회원등급 3,000,000 LVpt 적립
        <br /> · 블랙 회원등급 10,000,000 LVpt 적립
        <br /> · 사파이어 회원등급 30,000,000 LVpt 적립
        <br /> · 다이아몬드 회원등급 50,000,000 LVpt 적립
      </>
    ),
  },
  {
    title: '등급 하락도 발생하나요?',
    content: <>등급 하락은 없습니다.</>,
  },
  {
    title: '각 포인트는 어떻게 적립해가나요?',
    content: (
      <>
        제품 구매, 각종 체험 서비스 이용으로 스노우피크 포인트(SPpt)와 라이프
        밸류 포인트(LVpt) 두 가지 포인트가 적립됩니다. 두 가지 포인트는
        스노우피크 직영점 및 공식 온라인 스토어, 스노우피크 스토어 등
        취급점에서의 제품 구매, 스노우피크가 운영하는 캠핑장 및 레스토랑, 카페,
        이벤트 참가 등 다양한 체험 서비스 이용을 통해 적립할 수 있습니다.
        스노우피크 포인트는 회원 등급에 따라 포인트 부여율이 다릅니다.
        <br />
        <br />
        각 등급의 스노우피크 포인트(SPpt) 부여율은 다음과 같습니다.
        <br />
        <br />
        · 레귤러 회원 : 구입 · 이용금액 2%
        <br />
        · 실버 회원 : 구입 · 이용금액 3%
        <br />
        · 골드 회원 : 구입 · 이용금액 5%
        <br />
        · 플래티넘 회원 : 구입 · 이용금액 6%
        <br />
        · 블랙 회원 : 구입 · 이용금액 7%
        <br />
        · 사파이어 회원 : 구입 · 이용금액 8%
        <br />
        · 다이아몬드 회원 : 구입 · 이용 금액 9%
        <br />
        <br />
        라이프 밸류 포인트는 1원 = 1포인트로 환산되며 체험 서비스 이용 시 2배
        포인트가 부여됩니다.
        <br />
        ※ 라이프 밸류 포인트는 등급에 따른 부여율 변동이 없습니다.
        <br />
        ※ 일부 제휴처 등에서는 2배가 아닌 정액이 부여되는 경우가 있습니다.
        <br />
        ※ 스노우피크 포인트 (단위 : SPpt)
        <br />
        ※ 라이프 밸류 포인트 (단위 : LVpt)
        <br />
      </>
    ),
  },
  {
    title: '적립된 스노우피크 포인트(SPpt)는 무엇에 사용할 수 있나요?',
    content: (
      <>
        적립된 스노우피크 포인트(SPpt)는 기존과 마찬가지로 오리지널 포인트 한정
        상품으로 교환이 가능하며 스노우피크 직영점, 공식 온라인 스토어에서
        1포인트=1원으로 제품 구매 시 사용할 수 있습니다.
        <br />※ 라이프 밸류 포인트는 등급 판정을 위한 포인트이며, 제품 구입 및
        포인트 상품 교환에는 이용하실 수 없습니다.
      </>
    ),
  },
  {
    title: '포인트 유효기간이 있나요?',
    content: (
      <>
        제품 구매, 각종 체험 서비스 이용으로 스노우피크 포인트(SPpt)와 라이프
        밸류 포인트(LVpt) 두 가지 포인트가 적립됩니다. <br />
        적립된 스노우피크 포인트는 스노우피크 직영점, 공식 온라인 스토어에서
        1포인트 = 1원으로 제품 구매 시 할인 혜택을 받으실 수 있으며 기존처럼
        오리지널 포인트 한정 상품으로 교환하실 수 있습니다. <br />
        최종 구매일로부터 365일 이내 SPpt 적립이 없을 경우 스노우피크 포인트는
        366일째에 소멸됩니다.
      </>
    ),
  },
  {
    title: '등급 판정 후 적립된 라이프 밸류 포인트(LVpt)는 어떻게 되나요?',
    content: (
      <>
        라이프 밸류 포인트는 누적되는 포인트이며 리셋되지 않습니다. <br />
        랭크 업 후에도 제품 구입이나 체험 서비스 등을 이용하시면 라이프 밸류
        포인트가 적립되어 다음 등급으로의 랭크 업 판정에 사용됩니다.
      </>
    ),
  },
];

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Brand', label: 'Brand', href: '#' },
  { id: '회원 포인트 제도', label: '회원 포인트 제도', href: '#' },
];

const MemberPointSystem = () => {
  const [isOpenPointDialog, setIsOpenPointDialog] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [activeTab, setActiveTab] = useState<'point' | 'grade' | 'faq'>(
    'point',
  );
  const isPc = useBreakpoint('pc');
  const stickyAreaRef = useRef<HTMLDivElement>(null);
  const pointRef = useRef<HTMLDivElement>(null);
  const gradeRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const headerHeight = isPc ? HEADER_PC_HEIGHT : HEADER_MOB_HEIGHT;
  const tabsHeight = isPc ? TABS_PC_HEIGHT : TABS_MOB_HEIGHT;

  const handleScroll = useCallback(() => {
    if (stickyAreaRef.current) {
      const rect = stickyAreaRef.current.getBoundingClientRect();

      if (rect.top > 0 && isFixed) {
        setIsFixed(false);
      } else if (rect.top <= 0 && !isFixed) {
        setIsFixed(true);
      }
    }

    // 화면에 보이는 컨텐츠에 맞게 activeTab 설정
    if (pointRef.current && gradeRef.current && faqRef.current) {
      const sections = [
        { ref: pointRef, name: 'point' as const },
        { ref: gradeRef, name: 'grade' as const },
        { ref: faqRef, name: 'faq' as const },
      ];

      let maxVisibleArea = 0;
      let activeSection: 'point' | 'grade' | 'faq' = 'point';

      sections.forEach(({ ref, name }) => {
        const rect = ref.current?.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const headerOffset = headerHeight + tabsHeight;

        if (!rect) return;

        // 섹션이 화면에 보이는 부분의 높이 계산
        const visibleTop = Math.max(rect.top, headerOffset);
        const visibleBottom = Math.min(rect.bottom, viewportHeight);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);

        // 화면에 보이는 면적이 가장 큰 섹션을 찾음
        if (visibleHeight > maxVisibleArea) {
          maxVisibleArea = visibleHeight;
          activeSection = name;
        }
      });

      setActiveTab(activeSection);
    }
  }, [isFixed, headerHeight, tabsHeight]);

  useEffect(() => {
    handleScroll();
  }, [handleScroll]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return (
    <Main>
      <TopAreaBreadcrumb data={breadcrumbData} className={styles.breadcrumb} />
      <PageHeader className={styles['page-header']}>
        <PageHeaderLeft>
          <PageHeaderTitle size={2}>회원 포인트 제도</PageHeaderTitle>
        </PageHeaderLeft>
      </PageHeader>

      <div className={styles['intro-image']}>
        <Image
          src={`/img/brand/point/member-point-system-intro${isPc ? '-pc' : ''}.webp`}
          alt="회원 포인트 제도"
          width={isPc ? 1920 : 375}
          height={isPc ? 1080 : 700}
          sizes="(max-width: 1200px) 100vw, 1920px"
        />
      </div>

      <MainContainer maxWidth="140rem">
        <div className={styles.head}>
          <h3 className={styles['head-title']}>
            스노우피크의 <br className="visible-mob" /> 두 가지 포인트를
            소개합니다
          </h3>
          <p className={styles['head-description']}>
            등급에 따라 상품 구입 금액의 일정 비율로 적립되는 SPpt, 등급에 상관
            없이 상품 구입과 체험 서비스 이용 금액에 따라 적립되는 LVpt가
            있습니다.
            <br />
            기어 구매 뿐만 아니라 다양한 체험 서비스 이용을 통해 더욱 쉽게
            랭크업이 가능합니다.
          </p>
          <p className={styles['head-sub-title']}>
            스노우피크 포인트(SPpt)의
            <br className="visible-mob" /> 사용방법 확대
          </p>
          <p className={styles['head-sub-description']}>
            구매 시 적립된 스노우피크 포인트(SPpt)는 스노우피크 오리지널 포인트
            한정 상품으로 교환 가능하며 <br className="visible-pc" />
            직영점 및 공식 온라인 스토어에서 제품을 구매하거나 각종 체험 서비스
            이용 시에도 사용할 수 있습니다. <br className="visible-mob" />
            (1포인트 = 1원)
            <br />- 25년 하반기부터 카페&다이닝, 캠프필드 사용 가능 예정
          </p>
          <div className={styles['head-actions']}>
            <Anchor
              variant="outline"
              href="#"
              className={styles['point-button']}
            >
              포인트 상품 보기
            </Anchor>
            <Anchor
              variant="outline"
              href="#"
              className={styles['online-button']}
            >
              온라인 스토어
            </Anchor>
            <Anchor size="large" href="#" className={styles['join-button']}>
              스노우피크 포인트 회원가입
            </Anchor>
          </div>
        </div>

        <div className={styles['sticky-area']} ref={stickyAreaRef}>
          <Tabs
            value={activeTab}
            fullWidth
            className={clsx(styles.tabs, isFixed && styles['is-fixed'])}
          >
            <TabsList>
              <TabsTrigger
                value="point"
                className={styles['tabs-trigger']}
                onClick={() => {
                  if (pointRef.current) {
                    const offsetTop = pointRef.current.offsetTop;
                    window.scrollTo({
                      top: offsetTop - (headerHeight + tabsHeight),
                      behavior: 'smooth',
                    });
                  }
                }}
              >
                포인트
              </TabsTrigger>
              <TabsTrigger
                value="grade"
                className={styles['tabs-trigger']}
                onClick={() => {
                  if (gradeRef.current) {
                    const offsetTop = gradeRef.current.offsetTop;
                    window.scrollTo({
                      top: offsetTop - (headerHeight + tabsHeight),
                      behavior: 'smooth',
                    });
                  }
                }}
              >
                회원 등급
              </TabsTrigger>
              <TabsTrigger
                value="faq"
                className={styles['tabs-trigger']}
                onClick={() => {
                  if (faqRef.current) {
                    const offsetTop = faqRef.current.offsetTop;
                    window.scrollTo({
                      top: offsetTop - (headerHeight + tabsHeight),
                      behavior: 'smooth',
                    });
                  }
                }}
              >
                FAQ
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* 포인트 */}
          <div className={styles.point} ref={pointRef}>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>포인트 적립</h4>
            </div>
            <ul className={styles.list}>
              <li>
                <span className={styles['list-dot']} /> 포인트 가맹점에서 상품을
                구매하거나 체험 서비스 이용 시 회원번호를 제시하면 포인트가
                적립됩니다.
              </li>
              <li>
                <span className={styles['list-dot']} /> 온라인 홈페이지에서는
                로그인 후 구입하시면 자동으로 포인트가 적립됩니다.
              </li>
              <li>
                <span className={styles['list-dot']} /> 회원번호는 모바일 또는
                홈페이지에서 확인하실 수 있습니다.
              </li>
            </ul>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>
                제품 구입 및 체험 서비스 이용으로 쌓이는 두 가지 포인트
              </h4>
            </div>
            <dl className={styles['two-point']}>
              <div className={styles['two-point-item']}>
                <dt className={styles['two-point-title']}>
                  스노우피크 포인트(SPpt)
                </dt>
                <dd className={styles['two-point-content']}>
                  <ul className={styles.list}>
                    <li>
                      <span className={styles['list-dot']} />
                      제품 구입 및 체험 서비스 이용으로 적립되는 포인트
                    </li>
                    <li>
                      <span className={styles['list-dot']} />
                      등급에 따라 적립률 상이 (레귤러 회원의 경우 구매 금액의
                      2%, 다이아몬드 9% 적립)
                    </li>
                    <li>
                      <span className={styles['list-dot']} />
                      상품 구매 및 이벤트 참여 시 사용 가능, 포인트 한정
                      상품으로 교환 가능
                      <br className="visible-pc" /> 1 SPpt = 1원 (1,000원 이상
                      사용 가능)
                      <div className={styles['list-actions']}>
                        <Anchor size="xsmall" variant="outline" href="#">
                          포인트 상품 보기
                        </Anchor>
                        <Anchor size="xsmall" variant="outline" href="#">
                          온라인 스토어
                        </Anchor>
                      </div>
                    </li>
                  </ul>
                  <p className={styles['two-point-sub-title']}>
                    &lt;스노우피크 포인트(SPpt) 소멸&gt;
                  </p>
                  <ul className={styles.list}>
                    <li>
                      <span className={styles['list-dot']} />
                      SPpt의 유효 기간은 최종 구매일로부터 365일입니다.
                    </li>
                    <li>
                      <span className={styles['list-dot']} />
                      SPpt 최종 적립일부터 365일 이내 1 SPpt 이상 적립 시 SPpt는
                      소멸되지 않습니다.
                      <br />
                      (적립 미발생 시, 366일 째 잔여 SPpt 소멸)
                    </li>
                    <li>
                      <span className={styles['list-dot']} />그 외 사항은{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpenPointDialog(true);
                        }}
                      >
                        회원 포인트 약관
                      </button>
                      을 참조해주세요.
                    </li>
                  </ul>
                  <div className={styles['img-box']}>
                    <Image
                      src={`/img/brand/point/member-point-system-point${isPc ? '-pc' : ''}.webp`}
                      alt="스노우피크 포인트(SPpt)"
                      width={isPc ? 606 : 686}
                      height={isPc ? 310 : 490}
                      sizes="(max-width: 1200px) 100vw, 606px"
                    />
                  </div>
                </dd>
              </div>
              <div className={styles['two-point-item']}>
                <dt className={styles['two-point-title']}>
                  라이프 밸류 포인트(LVpt)
                </dt>
                <dd className={styles['two-point-content']}>
                  <ul className={styles.list}>
                    <li>
                      <span className={styles['list-dot']} />
                      등급 책정을 위한 포인트
                    </li>
                    <li>
                      <span className={styles['list-dot']} />
                      등급에 상관 없이 상품 구매 시 이용 금액의 1배,{' '}
                      <br className="visible-pc" /> 체험 서비스 이용 시 이용
                      금액의 2배의 포인트 적립
                      <br />
                      1원 구입 = 1 LVpt 적립
                      <br />
                      <small>
                        Ex. 1,000원 상품 구입 시 1,000 LVpt 적립 / 체험 서비스
                        이용 시 1,000원 이용으로 2,000 LVpt 적립
                      </small>
                    </li>
                    <li>
                      <span className={styles['list-dot']} />
                      상품 구매 및 이벤트 참여 시 사용 불가, 포인트 한정 상품
                      교환 불가
                    </li>
                    <li>
                      <span className={styles['list-dot']} />
                      포인트 소멸 없음
                    </li>
                  </ul>
                </dd>
              </div>
            </dl>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>
                직영점과 제휴처에서의 체험 서비스
              </h4>
            </div>
            <ul className={styles['service-list']}>
              <li>
                <div className={styles['service-item']}>
                  <Image
                    src={`/img/brand/point/member-point-system-service-1${isPc ? '-pc' : ''}.webp`}
                    alt="캠핑장 이용"
                    width={isPc ? 440 : 343}
                    height={isPc ? 300 : 100}
                    sizes="(max-width: 1200px) 100vw, 440px"
                  />
                </div>
              </li>
              <li>
                <div className={styles['service-item']}>
                  <Image
                    src={`/img/brand/point/member-point-system-service-2${isPc ? '-pc' : ''}.webp`}
                    alt="Cafe&Dining 이용"
                    width={isPc ? 440 : 343}
                    height={isPc ? 300 : 100}
                    sizes="(max-width: 1200px) 100vw, 440px"
                  />
                </div>
              </li>
              <li>
                <div className={styles['service-item']}>
                  <Image
                    src={`/img/brand/point/member-point-system-service-3${isPc ? '-pc' : ''}.webp`}
                    alt="이벤트 참가"
                    width={isPc ? 440 : 343}
                    height={isPc ? 300 : 100}
                    sizes="(max-width: 1200px) 100vw, 440px"
                  />
                </div>
              </li>
            </ul>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>
                스노우피크를 더 즐기실 수 있도록 체험은 2배 포인트로!
              </h4>
            </div>
            <div className={styles['save-point']}>
              <span className={styles['save-point-tag']}>적립 예시</span>
              <div className={styles['save-point-description']}>
                <strong>‘레귤러’ 회원</strong>이 체험 서비스{' '}
                <br className="visible-mob" />
                <strong>10,000원</strong>을 구매한다면
              </div>
              <ul className={styles['save-point-list']}>
                <li>
                  <span className={styles['save-point-list-ball']}>x2</span>
                  <span className={styles['save-point-list-text']}>
                    Life Value Point는<strong>20,000 LVpt 적립!</strong>
                  </span>
                </li>
                <li>
                  <span className={styles['save-point-list-ball']}>2%</span>
                  <span className={styles['save-point-list-text']}>
                    Snow Peak Point는
                    <strong>200 SPpt 적립!</strong>
                  </span>
                </li>
              </ul>
            </div>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>
                직영점과 제휴처에서의 상품 구매 시 적립
              </h4>
            </div>
            <div className={styles['save-point']}>
              <span className={styles['save-point-tag']}>적립 예시</span>
              <div className={styles['save-point-description']}>
                <strong>‘레귤러’ 회원</strong>이 상품(기어,어패럴){' '}
                <br className="visible-mob" />
                <strong>10,000원</strong>을 구매한다면
              </div>
              <ul className={styles['save-point-list']}>
                <li>
                  <span className={styles['save-point-list-ball']}>x1</span>
                  <span className={styles['save-point-list-text']}>
                    Life Value Point는<strong>10,000 LVpt 적립!</strong>
                  </span>
                </li>
                <li>
                  <span className={styles['save-point-list-ball']}>2%</span>
                  <span className={styles['save-point-list-text']}>
                    Snow Peak Point는
                    <strong>200 SPpt 적립!</strong>
                  </span>
                </li>
              </ul>
            </div>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>
                라이프 밸류 포인트 획득의 예
              </h4>
              <p className={styles['tabs-head-description']}>
                현재 국내에서 체험 가능한 서비스를 적극적으로 이용함으로써
                랭크업이 더욱 쉬워졌습니다.
              </p>
            </div>
            <div className={styles['save-point-2']}>
              <div className={styles['save-point-2-title']}>
                3,000,000LVpt
                <br className="visible-mob" /> 플래티넘 회원 등급으로 랭크업!
              </div>
              <div className={styles['save-point-2-list']}>
                <div className={styles['save-point-2-list-item']}>
                  <div className={styles['save-point-2-list-item-title']}>
                    기 존
                  </div>
                  <div className={styles['save-point-2-list-item-box']}>
                    <div className={styles['save-point-2-list-item-box-title']}>
                      <strong>[상품 구입]</strong>
                      누적 금액 3,000,000원
                    </div>
                    <div
                      className={styles['save-point-2-list-item-box-content']}
                    >
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-ball']
                        }
                      >
                        x1
                      </span>
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-text']
                        }
                      >
                        3,000,000LVpt
                      </span>
                    </div>
                  </div>
                </div>
                <div className={styles['save-point-2-list-item']}>
                  <div className={styles['save-point-2-list-item-title']}>
                    적립 예시1
                  </div>
                  <div className={styles['save-point-2-list-item-box']}>
                    <div className={styles['save-point-2-list-item-box-title']}>
                      <strong>[상품 구입]</strong>
                      누적 금액 2,000,000원
                    </div>
                    <div
                      className={styles['save-point-2-list-item-box-content']}
                    >
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-ball']
                        }
                      >
                        x1
                      </span>
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-text']
                        }
                      >
                        2,000,000LVpt
                      </span>
                    </div>
                  </div>
                  <PlusIcon strokeWidth={2.5} className={styles['plus-icon']} />
                  <div className={styles['save-point-2-list-item-box']}>
                    <div className={styles['save-point-2-list-item-box-title']}>
                      <strong>[카페&다이닝 5회 이용]</strong>
                      누적 금액 500,000원
                    </div>
                    <div
                      className={styles['save-point-2-list-item-box-content']}
                    >
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-ball']
                        }
                      >
                        x2
                      </span>
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-text']
                        }
                      >
                        1,000,000LVpt
                      </span>
                    </div>
                  </div>
                </div>
                <div className={styles['save-point-2-list-item']}>
                  <div className={styles['save-point-2-list-item-title']}>
                    적립 예시2
                  </div>
                  <div className={styles['save-point-2-list-item-box']}>
                    <div className={styles['save-point-2-list-item-box-title']}>
                      <strong>[상품 구입]</strong>
                      누적 금액 1,000,000원
                    </div>
                    <div
                      className={styles['save-point-2-list-item-box-content']}
                    >
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-ball']
                        }
                      >
                        x1
                      </span>
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-text']
                        }
                      >
                        1,000,000LVpt
                      </span>
                    </div>
                  </div>
                  <PlusIcon strokeWidth={2.5} className={styles['plus-icon']} />
                  <div className={styles['save-point-2-list-item-box']}>
                    <div className={styles['save-point-2-list-item-box-title']}>
                      <strong>[웨이, 이벤트 5회 참석]</strong>
                      누적 금액 500,000원
                    </div>
                    <div
                      className={styles['save-point-2-list-item-box-content']}
                    >
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-ball']
                        }
                      >
                        x2
                      </span>
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-text']
                        }
                      >
                        1,000,000LVpt
                      </span>
                    </div>
                  </div>
                  <PlusIcon strokeWidth={2.5} className={styles['plus-icon']} />
                  <div className={styles['save-point-2-list-item-box']}>
                    <div className={styles['save-point-2-list-item-box-title']}>
                      <strong>[카페&다이닝 5회 이용]</strong>
                      누적 금액 500,000원
                    </div>
                    <div
                      className={styles['save-point-2-list-item-box-content']}
                    >
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-ball']
                        }
                      >
                        x2
                      </span>
                      <span
                        className={
                          styles['save-point-2-list-item-box-content-text']
                        }
                      >
                        1,000,000LVpt
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>포인트별 적립률</h4>
            </div>
            <div className={clsx(styles.table, styles['point-save-table'])}>
              <table className={styles['table-root']}>
                <thead>
                  <tr>
                    <th>회원 등급</th>
                    <th>Regular</th>
                    <th>Silver</th>
                    <th>Gold</th>
                    <th>Platinum</th>
                    <th>Black</th>
                    <th>Sapphire</th>
                    <th>Diamond</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>등급 조건</th>
                    <td>회원가입 즉시</td>
                    <td>
                      누적 100만
                      <br />
                      LVpt 이상
                    </td>
                    <td>
                      누적 200만
                      <br />
                      LVpt 이상
                    </td>
                    <td>
                      누적 300만
                      <br />
                      LVpt 이상
                    </td>
                    <td>
                      누적 1000만
                      <br />
                      LVpt 이상
                    </td>
                    <td>
                      누적 3000만
                      <br />
                      LVpt 이상
                    </td>
                    <td>
                      누적 5000만
                      <br />
                      LVpt 이상
                    </td>
                  </tr>
                  <tr>
                    <th>SP포인트 적립률</th>
                    <td>2%</td>
                    <td>3%</td>
                    <td>5%</td>
                    <td>6%</td>
                    <td>7%</td>
                    <td>8%</td>
                    <td>9%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 회원 등급 */}
          <div className={styles.grade} ref={gradeRef}>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>
                라이프 밸류 포인트(LVpt) 기반의 회원 제도
              </h4>
            </div>
            <ul className={styles.list}>
              <li>
                <span className={styles['list-dot']} />
                회원 등급은 라이프 밸류 포인트를 기준으로 유지되며, 등급 하락
                없이 지속적으로 혜택을 받을 수 있습니다.
              </li>
              <li>
                <span className={styles['list-dot']} />
                1년 이내에 획득한 라이프 밸류 포인트가 1LVpt 이상이면, 회원
                등급에 따른 혜택이 지속됩니다.
              </li>
              <li>
                <span className={styles['list-dot']} />
                라이프 밸류 포인트가 각 등급에 필요한 포인트에 도달하면 등급이
                상향됩니다.
              </li>
              <li>
                <span className={styles['list-dot']} />
                라이프 밸류 포인트는 지속적으로 누적되며 리셋되지 않습니다.
              </li>
            </ul>
            <div className={clsx(styles.table, styles['life-value-table'])}>
              <table className={styles['table-root']}>
                <thead>
                  <tr>
                    <th>회원 등급</th>
                    <th>Regular</th>
                    <th>Silver</th>
                    <th>Gold</th>
                    <th>Platinum</th>
                    <th>Black</th>
                    <th>Sapphire</th>
                    <th>Diamond</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>선정 기준</th>
                    <td>-</td>
                    <td>누적 1,000,000</td>
                    <td>누적 2,000,000</td>
                    <td>누적 3,000,000</td>
                    <td>누적 10,000,000</td>
                    <td>누적 30,000,000</td>
                    <td>누적 50,000,000</td>
                  </tr>
                  <tr>
                    <th>등급 하락</th>
                    <td colSpan={7}>없음</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className={styles['tabs-head']}>
              <h4 className={styles['tabs-head-title']}>등급별 혜택</h4>
            </div>
            <div className={styles['graph-table']}>
              <table className={styles['graph-table-root']}>
                <colgroup>
                  <col style={{ width: 'auto' }} />
                  <col style={{ width: '15rem' }} />
                  <col style={{ width: '15rem' }} />
                  <col style={{ width: '15rem' }} />
                  <col style={{ width: '15rem' }} />
                  <col style={{ width: '15rem' }} />
                  <col style={{ width: '15rem' }} />
                  <col style={{ width: '15rem' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>다이아몬드 랭크업 축하 기프트 증정</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>Snow Peak 바우처 증정</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>Loyal Engagement 참가</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>Special Meeting 참가</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>Loyal Customer 체험 이벤트</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>연말 감사 노벨티 증정</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>Outdoor Lifestyle Catalog 증정</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>한정 상품 우선 구매</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>Snow Peak Way Premium 참가</th>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>Snow Peak Way 참가</th>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                    <td>
                      <span className={styles['graph-table-fill']} />
                    </td>
                  </tr>
                  <tr>
                    <th>구분</th>
                    <th>Regular</th>
                    <th>Silver</th>
                    <th>Gold</th>
                    <th>Platinum</th>
                    <th>Black</th>
                    <th>Sapphire</th>
                    <th>Diamond</th>
                  </tr>
                </tbody>
              </table>
            </div>
            <h5 className={styles['grade-benefit-title']}>
              1) Snow Peak 바우처 증정
            </h5>
            <ul className={styles.list}>
              <li>
                <span className={styles['list-dot']} />
                사파이어 등급 이상의 고객분들께 스노우피크 각 매장 및 협력사에서
                사용 가능한 모바일 바우처를 드립니다.
                <br />
                바우처 사용을 통해 스노우피크가 제안하는 다채로운 체험 서비스를
                누려보세요.
              </li>
            </ul>
            <h5 className={styles['grade-benefit-title']}>
              2) Loyal Engagement 개최
            </h5>
            <ul className={styles.list}>
              <li>
                <span className={styles['list-dot']} />한 해를 뜻깊게 마무리하기
                위해 유저분들과의 소중한 만남을 준비합니다.
              </li>
              <li>
                <span className={styles['list-dot']} />
                Special Meeting과 Loyal Engagement의 중복 참석은 불가한 점 양해
                부탁드립니다.
              </li>
            </ul>
            <h5 className={styles['grade-benefit-title']}>
              3) Loyal Customer 체험 이벤트
            </h5>
            <ul className={styles.list}>
              <li>
                <span className={styles['list-dot']} />
                스노우피크 본사 견학 및 국내 지방 상생 로컬 투어 등 스노우피크가
                제안하는 체험 가치입니다.
              </li>
            </ul>
          </div>

          {/* FAQ */}
          <div className={styles.faq} ref={faqRef}>
            <Accordion
              type="single"
              defaultValue="라이프 밸류 포인트(LVpt)란 무엇입니까?"
              className={styles['qna-accordion']}
            >
              {faqData.map(item => (
                <AccordionItem key={item.title} value={item.title}>
                  <AccordionTrigger className={styles['qna-accordion-trigger']}>
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent>{item.content}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </MainContainer>
      <PointTermsDialog
        open={isOpenPointDialog}
        onOpenChange={setIsOpenPointDialog}
      />
    </Main>
  );
};

export default MemberPointSystem;
