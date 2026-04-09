import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';

import styles from './page.module.scss';
import { PartnerDetail } from './_componetns/partnerDetail';
import { PartnerLink } from './_componetns/partnerLink';

const partnerDetailData = {
  id: '1',
  certification: true,
  title: '피카푸 피크닉앤글램핑 서울YMCA 도봉산점',
  imgs: [
    { id: '1', src: '/@dummy/img/partner-1-img.webp' },
    { id: '2', src: '/@dummy/img/partner-1-img.webp' },
    { id: '3', src: '/@dummy/img/partner-1-img.webp' },
  ],
  desc: '이지캠핑 · 카라반 · 피크닉 · 펜션',
  location: '경기 의정부시 평화로49번길 63',
  timeline:
    '숙박 15:00-11:00 / 런치피크닉 11:00-15:00 / 다이닝피크닉 16:00-21:00',
  tel: '010-8926-1824',
  basic: {
    location: '경기 의정부시 평화로49번길 63',
    time: '숙박 15:00-11:00 / 런치피크닉 11:00-15:00 / 다이닝피크닉 16:00-21:00',
    tel: '010-8926-1824',
  },
  facility: [
    { id: '1', txt: '전기', icon: '/img/campfield/electricity-icon.png' },
    { id: '2', txt: '와이파이', icon: '/img/campfield/wifi-icon.png' },
    { id: '3', txt: '온수', icon: '/img/campfield/hot-water-icon.png' },
    { id: '4', txt: '물놀이장', icon: '/img/campfield/water-park-icon.png' },
    { id: '5', txt: '산책로', icon: '/img/campfield/trail-icon.png' },
    { id: '6', txt: '운동장', icon: '/img/campfield/sports-field-icon.png' },
    { id: '7', txt: '마트/편의점', icon: '/img/campfield/market-icon.png' },
    { id: '9', txt: '장작판매', icon: '/img/campfield/firewood-icon.png' },
    { id: '10', txt: '트램폴린', icon: '/img/campfield/trampoline-icon.png' },
    { id: '11', txt: '운동시설', icon: '/img/campfield/gym-icon.png' },
    { id: '12', txt: '놀이터', icon: '/img/campfield/playground-icon.png' },
    { id: '13', txt: '바비큐', icon: '/img/campfield/bbq-icon.png' },
    {
      id: '14',
      txt: '웰컴드링크',
      icon: '/img/campfield/welcome-drink-icon.png',
    },
    {
      id: '15',
      txt: '공용샤워실',
      icon: '/img/campfield/shared-shower-icon.png',
    },
    {
      id: '16',
      txt: '공용화장실',
      icon: '/img/campfield/shared-restroom-icon.png',
    },
    { id: '17', txt: '개수대', icon: '/img/campfield/sink-icon.png' },
    { id: '18', txt: '카페', icon: '/img/campfield/cafe-icon.png' },
    {
      id: '19',
      txt: '편의점/매점',
      icon: '/img/campfield/convenience-store-icon.png',
    },
    { id: '19', txt: '라운지', icon: '/img/campfield/lounge-icon.png' },
    {
      id: '20',
      txt: '잔디그라운드',
      icon: '/img/campfield/grass-field-icon.png',
    },
    {
      id: '21',
      txt: '체험프로그램',
      icon: '/img/campfield/experience-icon.png',
    },
  ],
  available: [
    { id: '1', txt: '· 도봉산' },
    { id: '2', txt: '· 산책로' },
  ],
  map: '/@dummy/img/camp-1-info.webp',
};

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Campfield', label: 'Campfield', href: '#' },
  { id: 'partners', label: '제휴 캠핑장', href: '#' },
];

const PartnersDetail = () => {
  return (
    <Main>
      <PartnerLink />
      <TopArea>
        <TopAreaBreadcrumb data={breadcrumbData} />
      </TopArea>
      <MainContainer>
        <PageHeader style={{ marginTop: '0', marginBottom: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>제휴 캠핑장</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>

        <PartnerDetail data={partnerDetailData} />

        <div className={styles['button-area']}>
          <Anchor size="large" href="#" className={styles['list-button']}>
            목록
          </Anchor>
        </div>
      </MainContainer>
    </Main>
  );
};

export default PartnersDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
