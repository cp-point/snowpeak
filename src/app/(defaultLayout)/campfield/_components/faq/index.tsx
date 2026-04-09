'use client';

import { CampfieldContentHeader } from '@/app/(defaultLayout)/campfield/_components/campfieldContentHeader';
import { CampfieldContentHeaderLeft } from '@/app/(defaultLayout)/campfield/_components/campfieldContentHeader/CampfieldContentHeaderLeft.ui';
import { ButtonTabs } from '@/features/campfield/buttonTabs';
import { ButtonTabsTrigger } from '@/features/campfield/buttonTabs/BurttonTabsTrigger.ui';
import { ButtonTabsContent } from '@/features/campfield/buttonTabs/ButtonTabsContent.ui';
import { ButtonTabsList } from '@/features/campfield/buttonTabs/ButtonTabsList.ui';
import { Accordion } from '@/components/accordion';
import { AccordionContent } from '@/components/accordion/AccordionContent.ui';
import { AccordionItem } from '@/components/accordion/AccordionItem.ui';
import { AccordionTrigger } from '@/components/accordion/AccordionTrigger.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { AnswerIcon } from '@/components/icons';
import { Heading } from '@/components/typography/heading';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './Faq.module.scss';

const faqData = [
  {
    tabKey: 'content1',
    tabLabel: '예약취소 및 환불규정',
    items: [
      {
        id: 'item1',
        question: '예약은 언제 할 수 있나요?',
        answer:
          '예약은 1개월 전부터 가능합니다. 자세한 사항은 예약 사이트에서 확인하시기 바랍니다.',
      },
      {
        id: 'item2',
        question: '예약은 어디서 하나요?',
        answer:
          '캠프필드 사이트에서만 예약이 가능하며, 전화, 방문 예약은 불가합니다.',
      },
      {
        id: 'item3',
        question: '스노우피크 회원만 이용할 수 있나요?',
        answer:
          '스노우피크 공식 홈페이지에서 회원 가입 후, 예약하실 수 있습니다. (20세 미만 예약 불가)',
      },
      {
        id: 'item4',
        question: '예약 취소 규정은 어떻게 되나요?',
        answer:
          '7일 전 100% / 6일 전 80% / 5일 전 60% / 4일 전 40% / 3일전 20% / 2일전 0% / 1일 전 및 당일 0% 환불',
      },
      {
        id: 'item5',
        question: '부분 취소가 가능한가요?',
        answer: '부분 취소 가능합니다.',
      },
      {
        id: 'item6',
        question: '포인트 결제가 가능한가요?',
        answer:
          'SPpt 포인트 결제가 가능하며, 신용카드와 복합 결제도 가능합니다.',
      },
      {
        id: 'item7',
        question: '포인트 적립이 되나요?',
        answer: 'Lvpt, SPpt 포인트 적립이 가능합니다.',
      },
      {
        id: 'item8',
        question: '타인에게 양도가 가능한가요?',
        answer:
          '타인 양도는 불가하며, 체크인 시, 예약자 본인 확인이 이루어집니다.',
      },
      {
        id: 'item9',
        question: '악천후로 인한 취소 시, 환불이 되나요?',
        answer:
          '비, 바람, 눈으로 개인의 불편함에 의한 연기 신청이나 환불은 불가합니다. 우천 시, 우비를 지참해 주세요.<br/>나라에서 인정하는 천재지변으로 캠프필드 시설 이용이 불가할 경우, 취소 및 환불 처리됩니다.<br/>(예: 태풍, 폭설로 인한 차량 통제, 산불, 산사태, 진입 도로 유실로 이한 캠핑장 진입불가, 단수, 단전 등)<br/>위험 요소에 의해 관리자가 숙박이 불가능하다고 판단되는 경우, 취소 및 환불 처리됩니다.',
      },
    ],
  },
  {
    tabKey: 'content2',
    tabLabel: '체크인/체크아웃',
    items: [
      {
        id: 'item1',
        question: '투숙 요금은 언제 지불하나요?',
        answer: '캠프필드 웹사이트에서 예약 시 온라인 결제됩니다.',
      },
      {
        id: 'item2',
        question: '체크인, 체크아웃 시간은 언제인가요?',
        answer: '체크인 14:00 ~ 20:00, 체크아웃 11:00',
      },
      {
        id: 'item3',
        question: '청소 및 관리 시간은 언제인가요?',
        answer: '객실 청소 및 관리 11:00 ~ 14:00',
      },
      {
        id: 'item4',
        question: '매너 타임은 언제인가요?',
        answer: '오후 11시 ~ 오전 7시',
      },
      {
        id: 'item5',
        question: '밤에 차량 출입이 가능한가요?',
        answer:
          '오후 11시 부터 다음날 아침 7시까지는 비상 사태가 없는 한 출입이 허용되지 않습니다. 병이나 부상 등 긴급 상황이 발생했을 때는 관리자에게 말씀해 주십시오.',
      },
    ],
  },
  {
    tabKey: 'content3',
    tabLabel: '추가인원 및 추가차량',
    items: [
      {
        id: 'item1',
        question: '추가 인원 규정은 어떻게 되나요?',
        answer:
          '성인: 20,000원, 아이: 10,000원 (13세를 기준으로 성인과 아이 구분)',
      },
      {
        id: 'item2',
        question: '추가 차량이 가능한가요?',
        answer:
          '1사이트당 차량 1대이며, 추가 차량은 캠프필드 진입이 불가합니다.',
      },
      {
        id: 'item3',
        question: '방문자 출입이 가능한가요?',
        answer:
          '방문객의 출입을 금합니다. 단시간 방문도 불가하오니 이 점 양해 부탁드립니다.',
      },
    ],
  },
  {
    tabKey: 'content4',
    tabLabel: '캠핑',
    items: [
      {
        id: 'item1',
        question: '캠핑 기준 인원은 몇 명인가요?',
        answer:
          '한 사이트 내 성인 2명 + 자녀 2명 (총4명) / 추가 인원 포함 최대 6인(직계 가족만 가능)',
      },
      {
        id: 'item2',
        question: '사이트 크기는 얼마나 되나요?',
        answer:
          '10m× 10m 기준으로 사이트당 방문객 포함 최대 6명이 이용 가능합니다. 혼잡시에는 과도한 텐트나 피난소의 설치는 삼가해 주십시오. ',
      },
      {
        id: 'item3',
        question: '사이트 위치를 지정할 수 있나요?',
        answer:
          '캠핑 사이트의 위치 지정은 불가하며, 오토캠핑 사이트는 예약 시, 지정할 수 있습니다.',
      },
      {
        id: 'item4',
        question: '오토캠핑과 텐트스위트의 사이트 변경이 가능한가요?',
        answer: '사이트 자리 변경은 불가합니다.',
      },
      {
        id: 'item5',
        question: '장박이 가능한가요?',
        answer:
          '현재로서는 운영하지 않으며, 장박 운영 시 추후 별도 공지 할 예정입니다. ',
      },
      {
        id: 'item6',
        question: '한 사이트의 인원 수에 제한이 있나요?',
        answer: '한 사이트당 방문객 포함 최대 6명이 이용 가능합니다.',
      },
      {
        id: 'item7',
        question: '현장에서 바베큐나 화로대 사용이 가능한가요?',
        answer:
          '화로 사용이 가능합니다. 바베큐와 모닥불을 피울 시 지면에 영향을 주지 않는 높은 장비를 사용하십시오. 바비큐 및 화로대의 대여도 가능합니다.',
      },
    ],
  },
  {
    tabKey: 'content5',
    tabLabel: '차량',
    items: [
      {
        id: 'item1',
        question: '텐트 근처에 차를 주차할 수 있나요?',
        answer:
          '오토캠핑, 쥬바코를 제외한 모든 사이트는 주차장에 주차해 주세요. 사이트당 최대 1대의 차량이 허용되며, 차량이 잔디밭에 들어가는 것을 금합니다.',
      },
      {
        id: 'item2',
        question: '캠프필드 내 규정 속도',
        answer: '캠핑장 내 모든 구역에서는 20km로 제한됩니다.',
      },
      {
        id: 'item3',
        question: '새벽에 차량 출입이 가능한가요?',
        answer: '매일 밤 23시부터 오전 7시까지는 차량이동을 금지합니다.',
      },
      {
        id: 'item4',
        question: '카라반이나 트레일러가 들어갈 수 있습니까?',
        answer: '카라반, 텐트 트레일러, 폴딩 트레일러의 이용은 불가합니다.',
      },
    ],
  },
  {
    tabKey: 'content6',
    tabLabel: '시설',
    items: [
      {
        id: 'item1',
        question: '샤워실이 있나요?',
        answer: '캠핑장 내 공동 시설 구역에는 샤워실이 구비되어 있습니다.',
      },
      {
        id: 'item2',
        question: '샤워실에 어메니티가 있습니까?',
        answer:
          '공용샤워실에는 어메니티를 제공하지 않고 있습니다. 쥬바코에는 샴푸와 바디워시를 제공하고 있습니다.',
      },
      {
        id: 'item3',
        question: '개수대에 스펀지나 세제가 있습니까?',
        answer: '스펀지나 세제는 별도 제공하고 있지 않습니다.',
      },
      {
        id: 'item4',
        question: '캠프필드 내 식사를 할 수 있는 곳이 있나요?',
        answer:
          '본관의 카페&다이닝에서 이용하실 수 있습니다. 자세한 내용은 카페&다이닝으로 문의 주시기 바랍니다.',
      },
      {
        id: 'item5',
        question: '캠프필드 내 카페가 있나요?',
        answer:
          '본관의 카페&다이닝에서 이용하실 수 있습니다. 자세한 내용은 카페&다이닝으로 문의 주시기 바랍니다.',
      },
      {
        id: 'item6',
        question: '매점은 있나요?',
        answer:
          '매점 안에서는 아이스크림, 과자, 주스, 술, 컵라면 등을 판매하고 있습니다.',
      },
      {
        id: 'item7',
        question: '캠프필드 내 와이파이 사용이 가능한가요?',
        answer:
          '시설동과 쥬바코를 제외한 구역에서의 와이파이 사용은 어렵습니다. ',
      },
      {
        id: 'item8',
        question: '전기 시설이 있나요?',
        answer: '600w 이상의 전기용품 및 화기용품은 사용이 금지됩니다.',
      },
      {
        id: 'item9',
        question: '세탁기나 건조기가 있나요?',
        answer: '세탁기와 건조기는 별도 마련되어 있지 않습니다.',
      },
      {
        id: 'item10',
        question: '화장실 시설에 대해 자세히 알고 싶습니다.',
        answer: '화장실에는 온열 변기와 온수 비데가 설치되어 있습니다.',
      },
      {
        id: 'item11',
        question: '개수대가 있나요?',
        answer:
          '캠핑사이트 내 공용 개수대가 있으며, 쥬바코에는 별도의 싱크대가 있습니다.',
      },
      {
        id: 'item12',
        question: '급탕 설비가 있습니까?',
        answer: '화장실과 주방에는 온수가 준비되어 있습니다.',
      },
      {
        id: 'item13',
        question: '모닥불(지상에서 직접 모닥불)을 할 수 있습니까?',
        answer:
          '화로대 사용은 가능합니다. 베이스플레이트와 플레이트 스탠드를 활용하여 잔디와 데크의 손상을 방지해 주세요.',
      },
      {
        id: 'item14',
        question: '사용 후 숯은 어떻게 해야 하나요?',
        answer:
          '모닥불이나 바비큐 등의 불을 끌 수 있는 양동이가 각 취사동에 비치되어 있으므로, 물로 불을 끄고 봉투에 넣어 지정된 숯불에 버리십시오.',
      },
    ],
  },
  {
    tabKey: 'content7',
    tabLabel: '애견동반',
    items: [
      {
        id: 'item1',
        question: '애견동반이 가능한가요?',
        answer: '캠핑 A 사이트에서만 반려동물 동반이 가능합니다. ',
      },
      {
        id: 'item2',
        question: '애견동반은 몇마리까지 가능한가요?',
        answer:
          '애견동반은 10kg 미만의 소형견만 가능하며, 최대 2마리까지 동반 가능합니다.',
      },
      {
        id: 'item3',
        question: '반려견 용품이나 간식을 구매할 수 있는 곳이 있나요?',
        answer:
          '본관 매장에서 반려견 용품과, 카페&다이닝에서 반려견 간식의 구매가 가능합니다.',
      },
      {
        id: 'item4',
        question: '출입금지 견종',
        answer:
          '동물 보호법상 지정된 8대 맹견은 동반이 불가합니다.<br/>(도사견, 아메리칸 핏불테리어, 아메리칸 스태퍼드셔테리어, 스테퍼드셔 불테리어, 로드와일러, 티베탄 마스티프, 라이카, 오브차카, 캉갈, 울프독)',
      },
    ],
  },
  {
    tabKey: 'content8',
    tabLabel: '부가서비스',
    items: [
      {
        id: 'item1',
        question: '스노우피크 장비 대여를 렌탈할 수 있나요?',
        answer:
          '텐트를 비롯하여, 캠핑활동에 필요한 일부 품목을 대여해 드리고 있습니다. 웹사이트 확인 또는 관계자 및 카운터에 문의해주세요.',
      },
      {
        id: 'item2',
        question: '조식 서비스가 있나요?',
        answer:
          '쥬바코 숙박에는 조식서비스를 포함하고 있으며, 그 외 사이트는 온라인 예약 시, 신청하실 수 있습니다. ',
      },
    ],
  },
  {
    tabKey: 'content9',
    tabLabel: '안전 관리',
    items: [
      {
        id: 'item1',
        question: '응급 상황',
        answer:
          '응급 상황 발생 시 즉각 119 신고 및 내부 비상대응을 위해 관계자를 찾아주세요.',
      },
      {
        id: 'item2',
        question: '반려동물 응급 상황',
        answer:
          '반려동물 응급 상황 시 관계자를 찾아 응급처치 키트로 신속히 조치해주세요.',
      },
      {
        id: 'item3',
        question: '화재',
        answer:
          '소화 시설을 활용해 초동 소화 조치로 대응해주세요. 이후 관계자의 안내에 따라 캠핑장 내 마련된 경로로 전원 신속 대피해주세요.',
      },
    ],
  },
  {
    tabKey: 'content10',
    tabLabel: '스노우피크 GO',
    items: [
      {
        id: 'item1',
        question: '예약은 언제 할 수 있나요?',
        answer:
          '예약은 1개월 전부터 가능합니다. 자세한 사항은 예약 사이트에서 확인하시기 바랍니다.',
      },
      {
        id: 'item2',
        question: '예약은 어디서 하나요?',
        answer:
          '캠프필드 사이트에서만 예약이 가능하며, 전화, 방문 예약은 불가합니다.',
      },
      {
        id: 'item3',
        question: '스노우피크 회원만 이용할 수 있나요?',
        answer:
          '스노우피크 공식 홈페이지에서 회원 가입 후, 예약하실 수 있습니다. (20세 미만 예약 불가)',
      },
      {
        id: 'item4',
        question: '예약 취소 규정은 어떻게 되나요?',
        answer:
          '7일 전 100% / 6일 전 80% / 5일 전 60% / 4일 전 40% / 3일전 20% / 2일전 0% / 1일 전 및 당일 0% 환불',
      },
      {
        id: 'item5',
        question: '부분 취소가 가능한가요?',
        answer: '부분 취소 가능합니다.',
      },
      {
        id: 'item6',
        question: '포인트 결제가 가능한가요?',
        answer:
          'SPpt 포인트 결제가 가능하며, 신용카드와 복합 결제도 가능합니다.',
      },
      {
        id: 'item7',
        question: '포인트 적립이 되나요?',
        answer: 'Lvpt, SPpt 포인트 적립이 가능합니다.',
      },
      {
        id: 'item8',
        question: '타인에게 양도가 가능한가요?',
        answer:
          '타인 양도는 불가하며, 체크인 시, 예약자 본인 확인이 이루어집니다.',
      },
      {
        id: 'item9',
        question: '악천후로 인한 취소 시, 환불이 되나요?',
        answer:
          '비, 바람, 눈으로 개인의 불편함에 의한 연기 신청이나 환불은 불가합니다. 우천 시, 우비를 지참해 주세요.<br/>나라에서 인정하는 천재지변으로 캠프필드 시설 이용이 불가할 경우, 취소 및 환불 처리됩니다.<br/>(예: 태풍, 폭설로 인한 차량 통제, 산불, 산사태, 진입 도로 유실로 이한 캠핑장 진입불가, 단수, 단전 등)<br/>위험 요소에 의해 관리자가 숙박이 불가능하다고 판단되는 경우, 취소 및 환불 처리됩니다.',
      },
    ],
  },
  {
    tabKey: 'content11',
    tabLabel: '기타',
    items: [
      {
        id: 'item1',
        question: '분리수거는 어떻게 하나요?',
        answer:
          '지정된 장소에서 분리수거 해주세요.(가연성, 병,  캔, 페트병, 숯 등), 불연성 쓰레기는 직접 처리해 주세요.',
      },
      {
        id: 'item2',
        question: '밤에 출입할 수 있나요?',
        answer:
          '오후 9시 이후부터 다음날 아침 7시까지는 비상 사태가 없는 한 출입이 허용되지 않습니다.<br/>병이나 부상 등 긴급 상황이 발생했을 때는 관리자에게 말씀해 주십시오.',
      },
      {
        id: 'item3',
        question: '불은 몇 시에 꺼지나요?',
        answer:
          '오후 9시부터 오전 7시까지는 다른 손님에게 방해가 될 수 있는 소리와 행동을 금지합니다.<br/>안심하고 쉴 수 있도록 여러분의 협력을 부탁드립니다.',
      },
      {
        id: 'item4',
        question: '곤충(모기 등)이 있습니까?',
        answer:
          '모기는 거의 없지만, 모기가 서식하고 있기 때문에 모기에 대한 대책을 안내합니다.',
      },
      {
        id: 'item5',
        question: '배달이 가능한가요?',
        answer:
          '캠핑장 내 이용객 외 출입이 금지하고 있습니다. 배달은 지정된 시간대 및 수령 장소에서만 가능합니다.',
      },
      {
        id: 'item6',
        question: '흡연이 가능한가요?',
        answer:
          '캠프필드 전구역 금연입니다. (지정된 흡연 구역(본관)을 이용해 주세요.)',
      },
      {
        id: 'item7',
        question: '불꽃놀이를 할 수 있나요?',
        answer: '불꽃놀이는 금지되어 있습니다.',
      },
    ],
  },
];

export const Faq = () => {
  const isPc = useBreakpoint('pc');
  return (
    <div className={styles.faq}>
      <CampfieldContentHeader>
        <CampfieldContentHeaderLeft>
          <Heading size={3}>자주하는 질문</Heading>
        </CampfieldContentHeaderLeft>
      </CampfieldContentHeader>
      <div className={styles.faqTabs}>
        <ButtonTabs defaultValue="content1">
          <ButtonTabsList gap={isPc ? '1rem' : '0.5rem'}>
            {faqData.map(item => (
              <ButtonTabsTrigger value={item.tabKey} key={item.tabKey}>
                {item.tabLabel}
              </ButtonTabsTrigger>
            ))}
          </ButtonTabsList>
          {faqData.map(item => (
            <ButtonTabsContent
              value={item.tabKey}
              key={item.tabKey}
              className={styles['faq-content']}
            >
              <Accordion type="single">
                {item.items.map((item, index) => (
                  <AccordionItem value={item.id} key={index}>
                    <AccordionTrigger>
                      <div className={styles.type}>Q.</div>
                      <div className={styles.question}>{item.question}</div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className={styles.content}>
                        <div className={styles.type}>A.</div>
                        <div
                          className={styles.answer}
                          dangerouslySetInnerHTML={{
                            __html: item.answer,
                          }}
                        ></div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ButtonTabsContent>
          ))}
        </ButtonTabs>
      </div>
      <div className={styles.contact}>
        <p className={styles['contact-title']}>
          캠프필드에 대해 더 궁금한 점이 있으신가요?
        </p>
        <div className={styles['contact-button']}>
          <Anchor
            href="#"
            variant="outline"
            block
            size={isPc ? 'medium' : 'small'}
          >
            문의하기
            <AnswerIcon
              size={isPc ? '2.4rem' : '2rem'}
              className={styles['contact-icon']}
            />
          </Anchor>
        </div>
      </div>
    </div>
  );
};
