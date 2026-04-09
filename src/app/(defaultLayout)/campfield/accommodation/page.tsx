import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Tabs } from '@/components/tabs';
import { TabsContent } from '@/components/tabs/TabsContent.ui';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';

import { CampfieldReserve } from '../_components/campfieldReserve';
import styles from './page.module.scss';
import { AmenityGroup } from './_components/amenityGroup';
import { ConvenienceGroup } from './_components/convenienceGroup';
import { FacilityInfoGroup } from './_components/facilityInfoGroup';
import { InfoGroup } from './_components/infoGroup';
import { MapGroup } from './_components/mapGroup';
import { NearbyFacilitiesGroup } from './_components/nearbyFacilitiesGroup';
import { PageIntro } from './_components/pageIntro';
import { RentalServiceGroup } from './_components/rentalServiceGroup';
import { ZoneGroup } from './_components/zoneGroup';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Campfield', label: 'Campfield', href: '#' },
  { id: 'CampfieldIntro', label: '캠프필드 소개', href: '#' },
  { id: 'Accommodation', label: '숙박 유형', href: '#' },
];
const accommodationData = [
  {
    id: 'camping',
    info: {
      label: '캠핑',
      labelEn: 'Camping',
      image: '/img/campfield/accommodation/accommodation1-pc.webp',
      mapImage: '/img/campfield/accommodation/map-01-pc.webp',
      mapFocus: {
        top: 255,
        left: 625,
        zoom: 1.9,
      },
      description:
        '스노우피크 캠프필드는 자연스러운 땅의 모습을 살려 사이트를 이용할 수 있도록 캠핑 사이트의 구획을 최대한 나누지 않았습니다. <br /> 덕분에 그날의 풍향이나 기온을 살펴 자유롭게 장소를 정할 수 있고, 스노우피크의 여러 제품을 땅 위에 넓게 펼칠 수 있습니다. <br /> 애초에 자연은 내 것과 네 것을 나눌 수 없기에, 선을 지운 곳에는 자연 속에 잠시 머무르는 캠퍼들 간의 유쾌한 대화가 오고 갑니다.',
      conveniences: [
        {
          label: '기준 인원',
          value:
            '성인 2명, 아동 2명 (총 4명 기준) + 1인 추가 유료 (최대 5인) <br class="visible-mob" /> *아동은 12세 미만, 36개월 미만의 유아인 경우 무료',
        },
        {
          label: '체크인 / 체크아웃',
          value: '체크인 14:00~17:00 / 체크아웃 10:00',
        },
        {
          label: '사이트 구역',
          value:
            '캠핑 A : 7개 사이트 | 캠핑 B : 14개 사이트 | 캠핑 C : 14개 사이트 | 캠핑 D : 7개 사이트',
        },
        {
          label: '사이트 바닥',
          value: '잔디',
        },
        {
          label: '사이트 크기',
          value: '10m X 10m',
        },
        {
          label: '사이트 특징',
          value:
            '캠핑 A : 반려견 동반 가능 | 캠핑 B,C,D : 반려견 동반 불가 | 전체 사이트 금연',
        },
        {
          label: '조식 서비스',
          value:
            '불포함, 신청 가능 *예약 시 인원 수대로 신청, 알러지가 있으신 분은 별도로 연락 부탁드립니다.',
        },
        {
          label: '이용 서비스',
          value: '캠핑 웨건 대여 (이동 후 반납)',
        },
        {
          label: '차량 진입',
          value: '불가능',
        },
      ],
    },
    showConvenience: false,
    amenityType: null,
  },
  {
    id: 'autoCamping',
    info: {
      label: '오토캠핑',
      labelEn: 'Auto-Camping',
      image: '/img/campfield/accommodation/accommodation2-pc.webp',
      mapImage: '/img/campfield/accommodation/map-02-pc.webp',
      mapFocus: {
        top: 75,
        left: 610,
        zoom: 1.9,
      },
      description:
        '캠프필드 가장 안쪽, 고지대에 자리하고 있는 오토캠핑 구역은 한적한 자연 속에서 프라이빗하게 시간을 보낼 수 있는 구역입니다. <br /> 최대 7팀만 입장 가능하여 혼잡함 없이 여유로운 캠핑이 가능하고, 장비가 많아도 편리하게 캠핑을 즐길 수 있습니다. <br /> 거리를 둔 진정한 휴식이 가능합니다.',
      conveniences: [
        {
          label: '기준 인원',
          value:
            '성인 2명, 아동 2명 (총 4명 기준) + 1인 추가 유료 (최대 5인) <br class="visible-mob" /> *아동은 12세 미만, 36개월 미만의 유아인 경우 무료',
        },
        {
          label: '체크인 / 체크아웃',
          value: '체크인 14:00~17:00 / 체크아웃 10:00',
        },
        {
          label: '사이트 구역',
          value: '오토캠핑',
        },
        {
          label: '사이트 바닥',
          value: '데크 8m X 6m',
        },
        {
          label: '사이트 크기',
          value: '10m X 8m',
        },
        {
          label: '사이트 특징',
          value: '반려견 동반 불가, 금연',
        },
        {
          label: '조식 서비스',
          value:
            '불포함, 신청 가능 *예약 시 인원 수대로 신청, 알러지가 있으신 분은 별도로 연락 부탁드립니다.',
        },
        {
          label: '이용 서비스',
          value: '캠핑 웨건 대여 (이동 후 반납)',
        },
        {
          label: '차량 진입',
          value: '가능',
        },
      ],
    },
    showConvenience: false,
    amenityType: null,
  },
  {
    id: 'tentSuite',
    info: {
      label: '텐트 스위트',
      labelEn: 'Tent Suites',
      image: '/img/campfield/accommodation/accommodation3-pc.webp',
      mapImage: '/img/campfield/accommodation/map-03-pc.webp',
      mapFocus: {
        top: 110,
        left: 330,
        zoom: 1.9,
      },
      description:
        '‘텐트가 없어서 캠핑을 못 해봤어요.’, ‘진짜 자연 속에서 쉬어보고 싶어요.’ 주변에서 심심찮게 들려오는 목소리들입니다. <br /> 우리는 이 목소리를 흘려듣지 않고 스노우피크의 기어를 제공하는 텐트 스위트를 운영합니다. 남녀노소 빈손으로, 가뿐히 다녀가세요. <br /> 스노우피크 캠프필드에는 궁금한 기어에 대해 언제든 부담 없이 물어볼 수 있는 스태프가 있습니다.',
      conveniences: [
        {
          label: '기준 인원',
          value:
            '성인 2명, 아동 2명 (총 4명 기준) + 1인 추가 유료 (최대 5인) <br class="visible-mob" /> *아동은 12세 미만, 36개월 미만의 유아인 경우 무료',
        },
        {
          label: '체크인 / 체크아웃',
          value: '체크인 14:00~17:00 / 체크아웃 10:00',
        },
        {
          label: '침구류 구성',
          value: '이너매트 1개, 그랜드오프톤 더블1600 2개',
        },
        {
          label: '사이트 구성',
          value:
            '랜드록 풀 세트 구성, 조리기구, IGT 주방 세트, 테이블 및 의자(4인), 화로 세트',
        },
        {
          label: '텐트 크기',
          value: '625cm X 405cm (이너룸 : 360cm X 230cm) | 잔디 공간 : 4m X 2m',
        },
        {
          label: '사이트 특징',
          value: '반려견 동반 불가, 금연',
        },
        {
          label: '조식 서비스',
          value:
            '불포함, 신청 가능 *예약 시 인원 수대로 신청, 알러지가 있으신 분은 별도로 연락 부탁드립니다.',
        },
        {
          label: '이용 서비스',
          value: '장작 1Box, 조리용 가스 1개',
        },
        {
          label: '차량 진입',
          value: '가능',
        },
      ],
    },
    showConvenience: true,
    amenityType: 'text',
  },
  {
    id: 'jyubako',
    info: {
      label: '쥬바코',
      labelEn: 'Jyubako',
      image: '/img/campfield/accommodation/accommodation4-pc.webp',
      mapImage: '/img/campfield/accommodation/map-04-pc.webp',
      mapFocus: {
        top: 200,
        left: 320,
        zoom: 1.9,
      },
      description:
        '스노우피크의 시그니처 미니멀리즘 디자인으로 설계된 쥬바코에서 자연 속 휴식을 만끽하며 경험해 보세요. <br />각 객실에는 냉난방 조절 시스템, 퀸 사이즈 침대, 전용 욕실, 침구류, 거실 공간, 간이 주방, 미니 냉장고를 갖추고 있습니다. <br /> 성인 2명을 기준으로 설계되었으며, 추가 매트 대여를 통해 최대 2명의 어린이를 추가로 수용할 수 있습니다.',
      conveniences: [
        {
          label: '기준 인원',
          value:
            '성인 2명, 추가 매트 대여 시 아동 2명 추가 가능 <br class="visible-mob" /> *아동은 12세 미만, 36개월 미만의 유아인 경우 무료',
        },
        {
          label: '체크인 / 체크아웃',
          value: '체크인 14:00~17:00 / 체크아웃 10:00',
        },
        {
          label: '침대 타입',
          value: '퀸 사이즈 (폭 131~150cm) 1개',
        },
        {
          label: '객실 구성',
          value: '침실, 욕실/화장실',
        },
        {
          label: '객실 크기',
          value: '11㎡',
        },
        {
          label: '객실 특징',
          value: '반려견 동반 불가, 조리 금지, 금연',
        },
        {
          label: '조식 서비스',
          value: '포함 *알러지가 있으신 분은 별도로 연락 부탁드립니다.',
        },
        {
          label: '석식 서비스',
          value:
            ' 그릴 비비큐 세트 제공 <br /> - 기어 : 리프트업 BBQ-BOX, 피츠통, 숯 <br />- 음식 : 고기(삼겹살&목살) 1kg, 소시지 400g, 채소, 소스',
        },
        {
          label: '객식 서비스',
          value: '와이파이',
        },
        { label: '차량 진입', value: '가능' },
      ],
    },
    showConvenience: true,
    amenityType: 'tabs',
  },
];

const Accommodation = () => {
  return (
    <Main style={{ overflow: 'hidden' }}>
      <TopArea>
        <TopAreaBreadcrumb data={breadcrumb} />
      </TopArea>
      <MainContainer>
        <CampfieldReserve />
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>캠프필드 숙박 유형</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <div className={styles['accommodation-content']}>
          <PageIntro></PageIntro>
          <Tabs defaultValue="camping" fullWidth>
            <div className={styles['tabs-list']}>
              <TabsList>
                <TabsTrigger value="camping">
                  <span className={styles['tab-trigger']}>캠핑</span>
                </TabsTrigger>
                <TabsTrigger value="autoCamping">
                  <span className={styles['tab-trigger']}>오토캠핑</span>
                </TabsTrigger>
                <TabsTrigger value="tentSuite">
                  <span className={styles['tab-trigger']}>텐트 스위트</span>
                </TabsTrigger>
                <TabsTrigger value="jyubako">
                  <span className={styles['tab-trigger']}>쥬바코</span>
                </TabsTrigger>
              </TabsList>
            </div>
            {accommodationData.map(item => (
              <TabsContent key={item.id} value={item.id}>
                <div className={styles['tab-content-wrapper']}>
                  <InfoGroup data={item.info} />
                  {item.showConvenience && <ConvenienceGroup />}
                  <RentalServiceGroup />
                  {item.amenityType && <AmenityGroup type={item.amenityType} />}
                  <MapGroup
                    mapImage={item.info.mapImage}
                    mapFocus={item.info.mapFocus}
                  />
                  <ZoneGroup tabId={item.id} />
                  <FacilityInfoGroup tabId={item.id} />
                  <NearbyFacilitiesGroup />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </MainContainer>
    </Main>
  );
};

export default Accommodation;
