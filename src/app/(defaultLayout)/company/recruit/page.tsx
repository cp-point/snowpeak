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
import { useControlFixedBg } from '@/libs/hooks/useControlFixedBg';
import useTextMotion from '@/libs/hooks/useTextMotion';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';
import { ApplyCompany } from './_components/applyCompany';
import { Table } from './_components/table';
import { TableCaption } from './_components/table/TableCaption.ui';
import { TableRoot } from './_components/table/TableRoot.ui';
import { TableTbody } from './_components/table/TableTbody.ui';
import { TableTd } from './_components/table/TableTd.ui';
import { TableTh } from './_components/table/TableTh.ui';
import { TableTr } from './_components/table/TableTr.ui';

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
    id: '인재채용',
    label: '인재채용',
    href: '#',
  },
];

const Recruit = () => {
  const isPc = useBreakpoint('pc');
  const bg1Ref = useRef<HTMLImageElement>(null);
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
            <PageHeaderTitle size={2}>인재채용</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>

        <section className={styles.section01} ref={section01Ref}>
          <div className={styles['sticky-image']}>
            <Image
              src="/img/company/recruit/bg-1-pc.webp"
              fill
              priority
              alt="배경"
              ref={bg1Ref}
            />
          </div>
          <div className={styles['sticky-container']} ref={section01ContentRef}>
            <div className={styles['sticky-content']}>
              <h3 ref={section01Text01Ref}>
                함께 도전하고 성장하는 우리,
                <br />
                당신을 기다립니다.
              </h3>
            </div>
          </div>
          <div className={styles.dim} ref={section01DimRef}></div>
        </section>
      </MainContainer>

      <div className={styles['section-container']}>
        <MainContainer maxWidth="140rem" className={styles['main-container']}>
          <div className={styles['sticky-area']}>
            <div className={styles['sticky-aside']}>
              <h4 className={styles['sticky-aside-title']}>조직소개</h4>
            </div>

            <div className={styles['sticky-wrap']}>
              <section className={styles['section-item']}>
                <h5 className={styles['section-item-title']}>영업 본부</h5>
                <Table>
                  <TableRoot>
                    <TableCaption>영업 본부</TableCaption>
                    <TableTbody>
                      <TableTr>
                        <TableTh rowSpan={3} width="15rem">
                          영업부
                        </TableTh>
                        <TableTh width="15rem">영업과</TableTh>
                        <TableTd>국내 딜러 영업을 담당합니다.</TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>어패럴과</TableTh>
                        <TableTd>스노우피크 어패럴 영업을 담당합니다.</TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>온라인과</TableTh>
                        <TableTd>
                          온라인 스토어와 외부 채널 관리 및 관련 고객 문의
                          응대를 담당합니다.
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>소매부</TableTh>
                        <TableTh>소매과</TableTh>
                        <TableTd>
                          스노우피크 직영점에서 제품의 판매와 매장 관리, 고객
                          관리를 담당합니다.
                        </TableTd>
                      </TableTr>
                    </TableTbody>
                  </TableRoot>
                </Table>
                <div className={styles['section-item-img']}>
                  <Image
                    src="/img/company/recruit/content-1-pc.webp"
                    alt="영업 본부"
                    width={1000}
                    height={520}
                  />
                </div>
              </section>
              <section className={styles['section-item']}>
                <h5 className={styles['section-item-title']}>관리 본부</h5>
                <Table>
                  <TableRoot>
                    <TableCaption>영업 본부</TableCaption>
                    <TableTbody>
                      <TableTr>
                        <TableTh rowSpan={4} width="15rem">
                          매니지먼트부
                        </TableTh>
                        <TableTh width="15rem">구매과</TableTh>
                        <TableTd>
                          스노우피크의 제품을 구매, 통관 수입 진행 및 재고를
                          관리합니다.
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>창고과</TableTh>
                        <TableTd>
                          경기도 파주의 자사 창고에서 상품의 운반 및 포장, 재고
                          관리와 출고를 담당합니다.
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>유저서비스과</TableTh>
                        <TableTd>
                          고객 상품의 수리, 유지 관리, CS를 담당합니다.
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>시스템실</TableTh>
                        <TableTd>
                          사내 전산 시스템 개발 및 보수를 포함한 전반적인 관리를
                          담당합니다.
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh rowSpan={2}>경영지원부</TableTh>
                        <TableTh>경리과</TableTh>
                        <TableTd>사내 회계 및 경리 업무를 담당합니다.</TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>총무과</TableTh>
                        <TableTd>
                          전사 시설 유지 및 보수를 포함한 전반적인 업무를
                          담당합니다.
                        </TableTd>
                      </TableTr>
                    </TableTbody>
                  </TableRoot>
                </Table>
                <div className={styles['section-item-img']}>
                  <Image
                    src="/img/company/recruit/content-2-pc.webp"
                    alt="영업 본부"
                    width={1000}
                    height={520}
                  />
                </div>
              </section>
              <section className={styles['section-item']}>
                <h5 className={styles['section-item-title']}>
                  브랜드인게이지먼트 본부
                </h5>
                <Table>
                  <TableRoot>
                    <TableCaption>영업 본부</TableCaption>
                    <TableTbody>
                      <TableTr>
                        <TableTh rowSpan={5} width="15rem">
                          브랜드 <br />
                          인게이지먼트부
                        </TableTh>
                        <TableTh width="15rem">컨텐츠기획과</TableTh>
                        <TableTd>
                          전사에서 발신하는 컨텐츠를 기획하고 홍보 마케팅을
                          담당합니다.
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>프로모션과</TableTh>
                        <TableTd>
                          고객 대상 프로모션 기획 및 진행, 전사 이벤트를
                          담당합니다.
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>사업기획실</TableTh>
                        <TableTd>
                          캠프필드와 비즈니스 솔루션을 비롯한 신규 사업 발굴 및
                          관리를 담당합니다.
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>디자인실</TableTh>
                        <TableTd>전사 디자인 업무를 담당합니다.</TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTh>F&B사업부</TableTh>
                        <TableTd>
                          용인 카페앤다이닝과 랜드스테이션 하남 카페를 중심으로
                          식사업을 전개합니다.
                        </TableTd>
                      </TableTr>
                    </TableTbody>
                  </TableRoot>
                </Table>
                <div className={styles['section-item-img']}>
                  <Image
                    src="/img/company/recruit/content-3-pc.webp"
                    alt="영업 본부"
                    width={1000}
                    height={520}
                  />
                </div>
              </section>
            </div>
          </div>
        </MainContainer>

        <section className={styles['work-condition']}>
          <div className={styles['work-condition-container']}>
            <h4 className={styles['work-condition-title']}>근무환경</h4>
            <dl className={styles['work-condition-list']}>
              <div>
                <dt>근무조건</dt>
                <dd>
                  경험을 고려한 승급제
                  <br />
                  (일부 연봉승급제)
                </dd>
                <dd>개인 능력 및 경력에 따라 협의</dd>
                <dd>일일 실근로 8시간, 주 5일 근무</dd>
              </div>
              <div>
                <dt>복지</dt>
                <dd>4대보험 가입</dd>
                <dd>상여 및 퇴직금</dd>
                <dd>사규에 따른 경조사 지원</dd>
                <dd>자사 제품 할인</dd>
                <dd>캠핑지원금 지급</dd>
                <dd>주택대출제도</dd>
                <dd>외국어교육비 지원</dd>
              </div>
              <div>
                <dt>우대사항</dt>
                <dd>아웃도어를 즐기는 자</dd>
                <dd>일어 및 영어 제3국 언어 가능자</dd>
                <dd>긍정적인 마인드 소유자</dd>
                <dd>동종업계 경력 소유자</dd>
              </div>
            </dl>
          </div>
        </section>
        <section className={styles['recruit-process']}>
          <div className={styles['recruit-process-container']}>
            <h4 className={styles['recruit-process-title']}>채용절차</h4>
            <div className={styles['recruit-process-img']}>
              <Image
                src="/img/company/recruit/content-4-pc.webp"
                alt="채용절차"
                width={998}
                height={248}
              />
            </div>
          </div>
        </section>
        <ApplyCompany />
      </div>
    </Main>
  );
};

export default Recruit;
