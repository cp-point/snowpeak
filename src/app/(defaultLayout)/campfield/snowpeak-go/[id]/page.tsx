import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import styles from './page.module.scss';
import { OnGoingSnowpeakGo } from './_components/onGoingSnowpeakGo';
import { ProductDetailContent } from './_components/productDetailContent';
import { ProductDetailImage } from './_components/productDetailImage';
import { ProductDetailInfo } from './_components/productDetailInfo';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Campfield', label: 'Campfield', href: '#' },
  { id: 'Snow Peak GO', label: 'Snow Peak GO', href: '#' },
];

const ProductDetailInfoData = {
  id: '123',
  type: '에버랜드 캠프필드',
  title:
    '가을 숲에서의 하루 오전권 가을 숲에서의 하루 오전권 가을 숲에서의 하루 오전권',
  info: [
    '자유 피크닉 1인 이용권',
    '9월 14일부터 11월 30일까지 11:00 - 18:00',
    '※ 오전권 11:00 - 14:00 | 오후권 : 14:00 - 18:00',
  ],
  price: '900,000',
};

const productDetailTemplate = `
HTML 에디터 컨텐츠
`;

const snowpeakGoNoteTemplate = `
<article class="snowpeak-go-note-template">
  <dl>
    <input type="radio" name="accordion" id="accordion1" checked />
    <div>
      <dt>
        <label for="accordion1">예약 및 이용 안내</label>
      </dt>
      <dd>
        <예약 방법><br>
        공식 웹사이트 또는 지정된 채널을 통해 사전 예약 필수입니다.<br>
        <일정 변경><br>
        이용일 최소 3일 전까지 변경 가능합니다.<br>
        <현장 등록><br>
        프로그램 내 잔여 좌석이 있을 경우에 한하여 당일 현장 결제 가능합니다.<br>
      </dd>
    </div>
    <input type="radio" name="accordion" id="accordion2" />
    <div>
      <dt>
        <label for="accordion2">프로그램 운영 및 안전 수칙</label>
      </dt>
      <dd>
        <날씨 영향><br>
        Snow Peak GO는 야외에서 진행되는 체험 프로그램으로, 기상 조건 및 현장 상황에 따라 야외 프로그램 중 일부 활동이 조정될 수 있습니다.<br>
        <안전 준수><br>
        운영진 안내에 따라 프로그램 참여 및 안전 수칙을 필수로 준수하여야 합니다.<br>
        <흡연 구역><br>
        캠프필드 내 모든 장소는 금연입니다. (흡연 구역은 본관만 운영)<br>
        <교통 안내><br>
        제 1주차장 및 제 2주차장에 주차 가능합니다. 예약 건당 1대의 주차 등록만 가능하며, 추가 차량에 대한 주차 요금은 별도로 부과됩니다. <br>
        도보로 이동하실 경우 에버랜드 정문까지 운영되는 셔틀버스를 이용해 주세요.<br>
        <사고 책임><br>
        개인 부주의로 인한 사고는 본인 책임입니다.<br>
        <애견 동반><br>
        반려견과 함께 동행 가능하나, 사고 발생 시 이용 제한 및 책임은 주인에게 있습니다. 동반 시 아래 유의사항을 준수해 주세요.<br>
        1) 다른 고객의 안전을 위해 리드줄은 1.5m 이내로 고정<br>
        2) 동물보호법상 지정된 맹견 및 사람을 공격해 상해를 입힐 가능성이 높은 개의 경우 출입 제한<br>
        3) 반려견의 배설물은 반드시 깨끗하게 처리<br>
        4) 다른 이용자들의 편의를 위해 과도한 소음 발생 주의<br>
        <어린이 보호><br>
        어린이 참가자는 보호자 동반 필수입니다.<br>
      </dd>
    </div>
    <input type="radio" name="accordion" id="accordion3" />
    <div>
      <dt>
        <label for="accordion3">장비 대여 및 이용 규정</label>
      </dt>
      <dd>
        <장비 제공><br>
        프로그램 참가자에게 프로그램에 필요한 장비가 제공됩니다.<br>
        <반납 규정><br>
        사용 후 반드시 반납, 파손·분실 시 비용이 청구될 수 있습니다.<br>
      </dd>
    </div>
    <input type="radio" name="accordion" id="accordion4" />
    <div>
      <dt>
        <label for="accordion4">개인정보 보호 및 긴급 연락처</label>
      </dt>
      <dd>
        <개인정보 이용><br>
        예약 시 제공된 정보는 프로그램 운영 및 고객 안내 목적으로만 사용됩니다.<br>
        <연락처><br>
        문의사항은 스노우피크 캠프필드(snowpeakgo@snowpeak.co.kr)로 연락해 주세요.<br>
      </dd>
    </div>
  </dl>
</article>
`;

const snowpeakGoDeliveryTemplate = `
<article class="snowpeak-go-delivery-template">
  <h4>취소 및 환불 정책</h4>
  <table>
    <caption>
      취소 및 환불 정책
    </caption>
    <tbody>
      <tr>
        <th>이용일 7일 전까지 취소 시</th>
        <td>전액 환불</td>
      </tr>
      <tr>
        <th>이용일 5일 전까지 취소 시</th>
        <td>70% 환불</td>
      </tr>
      <tr>
        <th>이용일 3일 전까지 취소 시</th>
        <td>50% 환불</td>
      </tr>
      <tr>
        <th>이용일 2일 전까지 취소 시</th>
        <td>30% 환불</td>
      </tr>
      <tr>
        <th>이용일 1일 전 및 당일 취소 시</th>
        <td>환불 불가</td>
      </tr>
    </tbody>
  </table>
  <ul>
    <li>
      - 단, 예약 확정 후 1시간까지는 일자에 관계없이 전액 환불
    </li>
    <li>
      - 운영 이틀 전 기상예보에 따라 운영이 어렵다고 판단되는 경우 전액 환불
    </li>
    <li>
      *우천 확률 60% 이상, 폭염(30도 이상), 기타 천재지변
    </li>
    <li>
      *단, 프로그램 특성에 따라 기준 변동 가능
    </li>
  </ul>
</article>
`;

const productDetailContentData = {
  productDetailTemplate,
  snowpeakGoNoteTemplate,
  snowpeakGoDeliveryTemplate,
};

const productDetailImagedata = [
  {
    id: '1',
    src: '/@dummy/img/snowpeak-go-product.jpg',
    alt: '배너1',
  },
  {
    id: '2',
    src: '/@dummy/img/snowpeak-go-product.jpg',
    alt: '배너2',
  },
  {
    id: '3',
    src: '/@dummy/img/snowpeak-go-product.jpg',
    alt: '배너3',
  },
  {
    id: '4',
    src: '/@dummy/img/snowpeak-go-product.jpg',
    alt: '배너4',
  },
  {
    id: '5',
    src: '/@dummy/img/snowpeak-go-product.jpg',
    alt: '배너5',
  },
];

const SnowpeakGoDetail = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb maxWidth="132rem" data={breadcrumb} />
      </TopArea>
      <MainContainer maxWidth="132rem" className={styles.container}>
        <ProductDetailImage
          className={styles['product-detail-image']}
          data={productDetailImagedata}
        />
        <ProductDetailInfo
          className={styles['product-detail-info']}
          data={ProductDetailInfoData}
        />
        <div className={styles.wrap}>
          <ProductDetailContent data={productDetailContentData} />
          <OnGoingSnowpeakGo />
        </div>
      </MainContainer>
    </Main>
  );
};

export default SnowpeakGoDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
