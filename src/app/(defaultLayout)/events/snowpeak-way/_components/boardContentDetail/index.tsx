'use client';

import Image from 'next/image';
import Link from 'next/link';

import { Accordion } from '@/components/accordion';
import { AccordionContent } from '@/components/accordion/AccordionContent.ui';
import { AccordionItem } from '@/components/accordion/AccordionItem.ui';
import { AccordionTrigger } from '@/components/accordion/AccordionTrigger.ui';
import { LongArrow } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import { EventApplyDialog } from '../eventApplyDialog/EventApplyDialog.ui';
import { OngoingContent } from '../ongoingContent';
import styles from './BoardContentDetail.module.scss';

export const BoardContentDetail = () => {
  const isPc = useBreakpoint('pc');
  const boxItems = [
    {
      id: 1,
      sub: '2025.3.28 ~ 3.30',
      title: 'Snow Peak Way 2025 in 옥천',
      text: '접수기간 3월 6일(목) 14시 ~ 3월 13(목) 11시',
      disabled: false,
    },
    {
      id: 2,
      sub: '2025.3.28 ~ 3.30',
      title: 'Snow Peak Way 2025 in 옥천',
      text: '접수기간 3월 6일(목) 14시 ~ 3월 13(목) 11시',
      disabled: true,
    },
    {
      id: 3,
      sub: '2025.3.28 ~ 3.30',
      title: 'Snow Peak Way 2025 in 옥천',
      text: '접수기간 3월 6일(목) 14시 ~ 3월 13(목) 11시',
      disabled: false,
    },
    {
      id: 4,
      sub: '2025.3.28 ~ 3.30',
      title: 'Snow Peak Way 2025 in 옥천',
      text: '접수기간 3월 6일(목) 14시 ~ 3월 13(목) 11시',
      disabled: false,
    },
  ];
  const AccordionItmes = [
    {
      id: 1,
      title: '포인트소멸에 관한 안내',
      text: (
        <>
          더 많은 유저분들께 참여 기회를 제공하기 위해, 스노우피크웨이 이벤트는
          해당 연도에 한 번만 참여 가능합니다.
          <br /> 신청은 대표자 1명만 가능하며, 동일한 그룹(가족,친구,지인
          등)에서 여러 개의 신청이 확인될 경우, 모든 신청이 무효화됩니다.
          <br />* 단, 해당 연도에 미당첨된 경우에는 여러 번 신청할 수 있습니다.{' '}
          <br />* 스노우피크웨이 프리미엄은 별도로 운영됩니다.
        </>
      ),
    },
    {
      id: 2,
      title: '신청 후 신청 인원 수를 늘릴 수 있나요?',
      text: (
        <>
          가능합니다. 단, 가족 구성원에 한하여 가능하며 최대 5인까지 참가
          가능합니다. 3만원의 추가 요금이 발생됩니다.
          <br /> (만 13세 미만은 추가 요금이 발생되지 않습니다. 변경이 필요한
          경우, QnA 게시판을 통해 남겨 주시기 바랍니다.
        </>
      ),
    },
    {
      id: 3,
      title: '당첨, 미당첨 여부는 어떻게 알 수 있나요?',
      text: (
        <>
          스노우피크 이벤트 당첨, 미당첨 여부는 모두 가입 시 등록하신 핸드폰
          번호로 문자 안내를 통해 알려드립니다.
          <br /> * 개인정보 업데이트를 반드시 해주시기 바라며, 핸드폰 번호 변경
          시 미등록으로 발생된 문제에 관하여 책임지지 않습니다.
        </>
      ),
    },
    {
      id: 4,
      title: '당첨 후 결제 방법은 어떻게 되나요?',
      text: (
        <>
          당첨자에 한하여 개인 결제창이 생성되며, 장바구니 화면의 개인결제를
          확인해 주세요.
        </>
      ),
    },
    {
      id: 5,
      title: '사이트 배정 방법은 어떻게 되나요?',
      text: (
        <>
          도착하신 순서에 따라 현장 대기 번호표를 배부하며 번호표 순번으로
          입장이 시작됩니다.
        </>
      ),
    },
    {
      id: 6,
      title: '이벤트 입장 시간은 어떻게 되나요?',
      text: <>금요일 오전 10시부터 입장이 가능합니다.</>,
    },
    {
      id: 7,
      title: '현장 접수는 어떻게 하면 되나요?',
      text: (
        <>
          현장 도착 후, 원하시는 사이트 설영 후 접수처에서 접수가 진행됩니다.
          <br /> * 금요일 : 오후 1시~3시, 4시~6시 / 2회 접수 진행
          <br /> * 토요일 : 오전 10시~12시 진행
        </>
      ),
    },
  ];

  return (
    <>
      <div className={styles['content-wrap']}>
        <div className={styles['top-img']}>
          <Image
            src={'/img/events/snowpeak-way-top-pc.webp'}
            alt="snowpeak way top img"
            width={1000}
            height={1077}
            className={styles.img}
          />
        </div>
        <div className={styles['about-wrap']}>
          <div className={styles['text-wrap']}>
            <span className={styles['about-sub']}>
              스노우피크와 함께하는 캠핑
            </span>
            <span className={styles['about-title']}>Snow Peak Way 2025</span>
            <span className={styles['about-text']}>
              들판을 마음껏 가로지르고, 모닥불 앞에 둘러앉아 깊은 대화를
              나눕니다.
              <br /> 우리는 자연과 사람, 웃음과 웃음을 이어주는 캠핑의 힘을
              믿습니다.
            </span>
            <Link href="#" className={styles['about-link']}>
              Snow Peak Way에 대해{' '}
              <span className={styles.icon}>
                <LongArrow size="4.2rem" />
              </span>
            </Link>
          </div>
          <Image
            src={'/img/events/snowpeak-way-about-pc.webp'}
            alt="snowpeak way about"
            width={700}
            height={746}
          />
        </div>
        <div className={styles['map-wrap']}>
          <span className={styles['img-map']}></span>
          <span className={styles['map-title']}>개최 장소 안내</span>
          <span className={styles['map-text']}>2025년 총 4회 개최 예정</span>
          <Image
            src={'/img/events/snowpeak-way-map-pc.webp'}
            alt="snowpeak way about"
            width={769}
            height={822}
          />
          <div className={styles['box-wrap']}>
            {boxItems.map(item => {
              return (
                <div key={item.id} className={styles.box}>
                  <span className={styles.sub}>{item.sub}</span>
                  <span className={styles.title}>{item.title}</span>
                  <span className={styles.text}>{item.text}</span>

                  {/* 이벤트 접수 버튼 */}
                  <EventApplyDialog disabled={item.disabled} />
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles['ongoing-wrapper']}>
          <h2 className={styles['ongoing-title']}>진행 컨텐츠</h2>
          <OngoingContent />
        </div>
        <div className={styles['faq-wrap']}>
          <h2 className={styles['faq-title']}>FAQ</h2>
          <Accordion type="single">
            {AccordionItmes.map((item, index) => {
              return (
                <AccordionItem value={`item${String(index + 1)}`} key={item.id}>
                  <AccordionTrigger>
                    <span className={styles['question-mark']}>Q</span>
                    <span className={styles['question-title']}>
                      {item.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className={styles['faq-accordion']}>
                    <div className={styles['accordion-text']}>
                      <span className={styles['answer-mark']}>A</span>
                      <span className={styles['answer-text']}>{item.text}</span>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
        <div className={styles['sponsor-wrap']}>
          <h2 className={styles['sponsor-title']}>SPONSOR</h2>
          <Image
            src={
              isPc
                ? '/img/events/snowpeak-way-sponsor-pc.webp'
                : '/img/events/snowpeak-way-sponsor.webp'
            }
            alt="snowpeak way top img"
            width={isPc ? 1000 : 664}
            height={isPc ? 160 : 612}
            className={styles.img}
          />
        </div>
      </div>
    </>
  );
};
