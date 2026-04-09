import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { AnswerIcon, DownloadIcon } from '@/components/icons';
import { ReadMore } from '@/components/others/readMore';
import { Tabs } from '@/components/tabs';
import { TabsContent } from '@/components/tabs/TabsContent.ui';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';
import { Paragraph } from '@/components/typography/paragraph';

import styles from './ProductDetailContent.module.scss';

import type { ComponentPropsWithRef } from 'react';

const productDetailTemplate = `
<article class="product-detail-template">
  <h3 class="title">
    Living
    <br />
    Shell Long Pro.
  </h3>
  <div class="split-section">
    <div class="item big">
      <h4 class="title">리빙 쉘 롱 Pro.</h4>
      <p class="desc">
        자연과 도시에는 경계선이 없습니다.
        <br />
        어디에나 녹색이 있고 바람이 불고 하늘이 펼쳐집니다.
      </p>
      <img
        src="/@dummy/template/product-detail-template-1.jpg"
        alt="이미지"
      />
    </div>
    <div class="item">
      <img
        src="/@dummy/template/product-detail-template-2.jpg"
        alt="이미지"
      />
      <p class="desc">
        보다 넓은 공간을 위한, 경험의 폭을 넓히는 스노우피크 쉘터 리빙 쉘 롱
        Pro.
      </p>
      <div class="specs">
        <p class="title">specs</p>
        <dl class="content">
          <div>
            <dt>size</dt>
            <dd>
              530x415x220(h)cm <br />
              storing 80x28x30(h)cm
            </dd>
          </div>
          <div>
            <dt>weight</dt>
            <dd>18.6kg</dd>
          </div>
          <div>
            <dt>capacity</dt>
            <dd>6 Person</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
  <div class="default-section">
    <h4 class="title">
      보다 넓은 공간을 위한,
      <span>경험의 폭을 넓히는 스노우피크 쉘터 리빙 쉘 롱 Pro.</span>
    </h4>
    <p class="desc">
      스노우피크의 베스트셀러 ‘리빙쉘’을 베이스로 사이즈를 확장한 롱
      버전입니다.
      <br />
      더욱 넓은 공간과 한층 더 견고해진 천의 강도로 제작된 제품으로 보다
      편안한 쉼터를 제공합니다.
    </p>
    <img
      src="/@dummy/template/product-detail-template-3.jpg"
      alt="이미지"
    />
  </div>
  <div class="split-section">
    <div class="item">
      <p class="desc">
        530cm의 넓은 깊이로 쾌적하고 여유로운 공간을 즐길 수 있습니다. 다른
        텐트*와 연결하여 쉘터와 텐트를 효과적으로 활용해 보세요.
      </p>
      <p class="desc">
        *대응 텐트 : 도크돔 Pro.6 아이보리, 어메니티돔 S/M/L
      </p>
      <img
        src="/@dummy/template/product-detail-template-4.jpg"
        alt="이미지"
      />
    </div>
    <div class="item big">
      <img
        src="/@dummy/template/product-detail-template-5.jpg"
        alt="이미지"
      />
      <p class="desc">
        광범위하게 메쉬를 매치해 개방적인 공간과 우수한 통기성을 확보한 이
        텐트는 비바람이 들어오지 않도록 막으며 유효 공간을 넓힐 수 있습니다.
      </p>
    </div>
  </div>
  <div class="info-list">
    <div class="item">
      <div class="img">
        <img
          src="/@dummy/template/product-detail-template-6.jpg"
          alt="이미지"
        />
      </div>
      <div class="content">
        <h4 class="title">삼각존&스커트</h4>
        <p class="desc">
          환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
          결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
          여름 공기의 침입을 방지해줍니다.
        </p>
      </div>
    </div>
    <div class="item">
      <div class="img">
        <img
          src="/@dummy/template/product-detail-template-6.jpg"
          alt="이미지"
        />
      </div>
      <div class="content">
        <h4 class="title">삼각존&스커트</h4>
        <p class="desc">
          환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
          결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
          여름 공기의 침입을 방지해줍니다.
        </p>
      </div>
    </div>
  </div>
  <div class="info-list half">
    <div class="item">
      <div class="img">
        <img
          src="/@dummy/template/product-detail-template-6.jpg"
          alt="이미지"
        />
      </div>
      <div class="content">
        <h4 class="title">삼각존&스커트</h4>
        <p class="desc">
          환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
          결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
          여름 공기의 침입을 방지해줍니다.
        </p>
      </div>
    </div>
    <div class="item">
      <div class="img">
        <img
          src="/@dummy/template/product-detail-template-6.jpg"
          alt="이미지"
        />
      </div>
      <div class="content">
        <h4 class="title">삼각존&스커트</h4>
        <p class="desc">
          환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
          결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
          여름 공기의 침입을 방지해줍니다.
        </p>
      </div>
    </div>
  </div>
  <div class="info-list width-562">
    <div class="item">
      <div class="img">
        <img
          src="/@dummy/template/product-detail-template-6.jpg"
          alt="이미지"
        />
      </div>
      <div class="content">
        <h4 class="title">삼각존&스커트</h4>
        <p class="desc">
          환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
          결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
          여름 공기의 침입을 방지해줍니다.
        </p>
      </div>
    </div>
    <div class="item">
      <div class="img">
        <img
          src="/@dummy/template/product-detail-template-6.jpg"
          alt="이미지"
        />
      </div>
      <div class="content">
        <h4 class="title">삼각존&스커트</h4>
        <p class="desc">
          환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
          결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
          여름 공기의 침입을 방지해줍니다.
        </p>
      </div>
    </div>
  </div>
  <div class="info-list width-400">
    <div class="item">
      <div class="img">
        <img
          src="/@dummy/template/product-detail-template-6.jpg"
          alt="이미지"
        />
      </div>
      <div class="content">
        <h4 class="title">삼각존&스커트</h4>
        <p class="desc">
          환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
          결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
          여름 공기의 침입을 방지해줍니다.
        </p>
      </div>
    </div>
    <div class="item">
      <div class="img">
        <img
          src="/@dummy/template/product-detail-template-6.jpg"
          alt="이미지"
        />
      </div>
      <div class="content">
        <h4 class="title">삼각존&스커트</h4>
        <p class="desc">
          환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
          결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
          여름 공기의 침입을 방지해줍니다.
        </p>
      </div>
    </div>
  </div>
  <div class="figure-caption">
    <img
      src="/@dummy/template/product-detail-template-6.jpg"
      alt="이미지"
    />
    <div class="content">
      <h4 class="title">삼각존&스커트</h4>
      <p class="desc">
        환기를 촉진하는 삼각존이 사이드 패널 상단에 배치되어 실내를 환기하고
        결로를 줄이고 외부 공기의 유입을 차단하는 스커트는 추운 계절과 더운
        여름 공기의 침입을 방지해줍니다.
      </p>
    </div>
  </div>
  <div class="figure-caption">
    <img
      src="/@dummy/template/product-detail-template-7.jpg"
      alt="이미지"
    />
    <div class="content">
      <h4 class="title">이너룸&사이드 패널</h4>
      <p class="desc">
        이너룸을 간단하게 연결할 수 있고 별도 프레임 없이 컴팩트하게 수납할
        수 있습니다. 지퍼로 되어 있는 사이드 패널은 센터 개방이 가능하여
        공기를 순환시키거나 캠퍼가 편안하게 출입할 수 있게 합니다.
      </p>
    </div>
  </div>
  <div class="figure-caption">
    <img
      src="/@dummy/template/product-detail-template-8.jpg"
      alt="이미지"
    />
    <div class="content">
      <h4 class="title">HD 타프 쉴드 렉터</h4>
      <p class="desc">
        리빙쉘롱 Pro.에는 쉴드 가공 처리가 되어 있습니다. 기온 35~45도의
        더운 날씨 속에서 노멀과 쉴드 각각의 타프 아래에 세팅한 테이블과
        직사광선 아래에 둔 테이블 등 총 3곳에서 온도를 측정한 결과 쉴드
        가공을 한 타프는 노멀보다 2~4도 낮은 온도차를 보여주었습니다. ※측정
        수치는 검증 환경에 따라 달라집니다
      </p>
    </div>
  </div>
  <div class="detail-image">
    <img
      src="/@dummy/template/product-detail-template-9.jpg"
      alt="이미지"
    />
  </div>
  <dl class="detail-info">
    <div class="row">
      <div class="item main">
        <dt>
          리빙쉘롱 Pro.
          <span>Living Shell Long Pro.</span>
        </dt>
        <dd>
          <img
            src="/@dummy/template/product-detail-template-10.jpg"
            alt="이미지"
          />
          <img
            src="/@dummy/template/product-detail-template-11.jpg"
            alt="이미지"
          />
        </dd>
      </div>
    </div>
    <div class="row">
      <div class="item">
        <dt>대응 인원</dt>
        <dd>6명</dd>
      </div>
      <div class="item">
        <dt>수납 시 이미지</dt>
        <dd>
          <img
            src="/@dummy/template/product-detail-template-12.jpg"
            alt="이미지"
          />
        </dd>
      </div>
    </div>
    <div class="row">
      <div class="item">
        <dt>세트 내용</dt>
        <dd>
          텐트 본체, 릿지폴, A프레임(x2), C프레임(x2), 텐트 프레임(x1),
          업라이트 폴 190(x2), 두랄루민펙(21cmx26), 스토퍼 로프(3.5mx 4,
          7mx2, 2mx4), 심 그립제, 수납 가방, 프레임 케이스, 펙 케이스
        </dd>
      </div>
      <div class="item">
        <dt>재질</dt>
        <dd>
          본체 150D 폴리에스테르 옥스 루프 부분 차광 피그먼트 PU 코팅 내수압
          3,000 mm 미니엄, 월 부분 내수압 1,800 mm 미니엄・테플론 발수
          가공・UV 코팅, 프레임/A6061(φ16 mm・19 mm)
        </dd>
      </div>
    </div>
  </dl>
</article>
`;

const characterTemplate = `
<article class="character-template">
  <h3>스테디셀러 쉘터, 리빙쉘롱 Pro.</h3>
  <ul class="tags">
    <li>
      #쉘터
    </li>
    <li>
      #가족텐트
    </li>
    <li>
      #6인용
    </li>
    <li>
      #shelter
    </li>
  </ul>
  <p>
    광범위하게 메쉬 패널이 설치되어 있어 실내 공간이 매우 개방적이며 또한 낮에는 햇빛을 받아 밝고 상쾌한 공간을 창출합니다.
  </p>
  <p>
    터널을 이용하지 않고 텐트와 도킹도 가능하며 같은 컬러의 타프, 텐트와 함께 사용하면 자연과 조화를 이루는 매력적인 캠프 장면을 연출합니다.
  </p>
  <p>
    루프 시트가 기본적으로 포함되어 있습니다.
  </p>
</article>
`;

const specTemplate = `
<article class="spec-template">
  <table>
    <caption>
      Spec
    </caption>
    <colgroup>
      <col width="130" />
      <col width="auto" />
    </colgroup>
    <tbody>
      <tr>
        <th style="text-align: center">무게</th>
        <td>텐트: 8.7kg, 타프: 7.2kg</td>
      </tr>
      <tr>
        <th style="text-align: center">수납 사이즈</th>
        <td>
          텐트 수납 케이스: 70x21x25(h)cm,<br />타프 수납 케이스: 75x21x18(h)cm
        </td>
      </tr>
      <tr>
        <th style="text-align: center">실내 높이</th>
        <td>160cm</td>
      </tr>
      <tr>
        <th style="text-align: center">세트 내용</th>
        <td>
          [텐트] 텐트 본체, 이너텐트, 센터프레임(x1), A프레임(x2), C프레임 (x2),
          두랄루민펙(21cmx14), 스토퍼 로프(3mx6), 수납 케이스, 프레임케이스,
          펙케이스<br />[타프] 타프 본체, 스틸폴(240cmx2), 스틸펙(30cmx8),
          스토퍼로프(두갈래용 10mx2, 3mx4), 수납 케이스, 폴케이스, 펙케이스
        </td>
      </tr>
      <tr>
        <th style="text-align: center">재질</th>
        <td>
          [텐트] 텐트 본체/75D폴리에스테르 태피터・PU 코팅 내수압 1,800mm
          미니엄・발수 가공・UV코팅이너월/ 68D폴리에스테르
          태피터바닥/210D폴리에스테르 옥스・PU코팅 내수압 1,800mm
          미니엄프레임/A6061(φ13mm)<br />타프] 210D 폴리에스테르 옥스・PU 코팅
          내수압 1,800mm 미니엄・발수 가공・UV코팅
        </td>
      </tr>
      <tr>
        <th style="text-align: center">바닥 내 수압</th>
        <td>1,800mm 미니엄</td>
      </tr>
      <tr>
        <th style="text-align: center">대응 인원 수</th>
        <td>3~4명</td>
      </tr>
      <tr>
        <th style="text-align: center">UV 코팅</th>
        <td>O</td>
      </tr>
    </tbody>
  </table>
  <table>
    <caption>
      Size
    </caption>
    <colgroup>
      <col width="130" />
      <col width="auto" />
      <col width="auto" />
      <col width="auto" />
      <col width="auto" />
      <col width="auto" />
    </colgroup>
    <tbody>
        <tr>
          <th>크기</th>
          <td style="text-align: center;">1</td>
          <td style="text-align: center;">S</td>
          <td style="text-align: center;">M</td>
          <td style="text-align: center;">L</td>
          <td style="text-align: center;">XL</td>
        </tr>
        <tr>
          <th>어깨 너비</th>
          <td style="text-align: center;">46</td>
          <td style="text-align: center;">48</td>
          <td style="text-align: center;">50</td>
          <td style="text-align: center;">52</td>
          <td style="text-align: center;">54</td>
        </tr>
        <tr>
          <th>가슴 너비</th>
          <td style="text-align: center;">49</td>
          <td style="text-align: center;">51</td>
          <td style="text-align: center;">54</td>
          <td style="text-align: center;">58</td>
          <td style="text-align: center;">62.5</td>
        </tr>
        <tr>
          <th>총장 (CB 기준)</th>
          <td style="text-align: center;">61.5</td>
          <td style="text-align: center;">65</td>
          <td style="text-align: center;">68.5</td>
          <td style="text-align: center;">73</td>
          <td style="text-align: center;">77.5</td>
        </tr>
        <tr>
          <th>소매 길이</th>
          <td style="text-align: center;">21</td>
          <td style="text-align: center;">24</td>
          <td style="text-align: center;">25</td>
          <td style="text-align: center;">27</td>
          <td style="text-align: center;">29</td>
        </tr>
        <tr>
          <th>소매 폭</th>
          <td style="text-align: center;">21</td>
          <td style="text-align: center;">21.5</td>
          <td style="text-align: center;">22.5</td>
          <td style="text-align: center;">24</td>
          <td style="text-align: center;">25.5</td>
        </tr>
        <tr>
          <th>팔길이</th>
          <td style="text-align: center;">44</td>
          <td style="text-align: center;">48</td>
          <td style="text-align: center;">50</td>
          <td style="text-align: center;">53</td>
          <td style="text-align: center;">56</td>
        </tr>
      </tbody>
  </table>
</article>
`;

const deliveryTemplate = `
<article class="delivery-template">
  <dl>
    <input type="radio" name="accordion" id="accordion1" checked />
    <div>
      <dt>
        <label for="accordion1">배송 안내</label>
      </dt>
      <dd>
        <ol>
          <li>
            1. 배송비는 기본 3,000원 추가되며 50,000원 이상 구매시 무료
            배송됩니다.
          </li>
          <li>
            2. 출고 후 배송까지는 통상 1~2일이 소요됩니다. (주말, 공휴일 제외,
            제주, 도서 산간지역 제외)
          </li>
          <li>
            3. 포인트 상품의 경우 구매 포인트에 상관없이 배송비가 적용되지
            않습니다. (배송비 무료)
          </li>
          <li>
            4. 대형화물 교환 및 반품시에는 반품 택배비 약 11,000원 ~ 25,000원
            (상품에 따라 차등)이 발생합니다.
          </li>
          <li>
            5. 택배사에 따라 출고 시일이 상이할 수 있습니다. (대형 상품 출고
            시 일반 택배보다 늦어질 수 있습니다.)
          </li>
        </ol>
      </dd>
    </div>
    <input type="radio" name="accordion" id="accordion2" />
    <div>
      <dt>
        <label for="accordion2">주문 취소 및 정보 수정</label>
      </dt>
      <dd>
        <ol>
          <li>
            1. 스노우피크는 소비자의 보호를 위해서 규정한 제반 법규를
            준수합니다.
          </li>
          <li>
            2. 주문취소는 좌측상단 메뉴선택 - [MY PAGE - 주문목록 - 주문번호
            클릭 후 하단 주문취소 버튼 클릭] 시 가능합니다. (출고준비시에는
            주문취소 버튼이 보이지 않습니다.)
          </li>
          <li>
            3. 주문하신 상품이 이미 배송된 경우에는 주문 취소가 불가하며 반품,
            교환, 환불만 가능합니다.
          </li>
          <li>
            4. 주소지 변경는 좌측상단 메뉴선택 - [MY PAGE - 주문목록 - 주문번호
            클릭 후 하단 정보수정]에서 수정가능합니다. (출고준비시에는 변경은
            불가합니다.)
          </li>
          <li>
            5. 송장번호 조회는 좌측상단 메뉴선택 - [MY PAGE - 주문목록 -
            주문번호 클릭 후 하단]에서 확인 가능합니다.
          </li>
        </ol>
      </dd>
    </div>
    <input type="radio" name="accordion" id="accordion3" />
    <div>
      <dt>
        <label for="accordion3">반품 안내</label>
      </dt>
      <dd>
        <ol>
          <li>
            1. 상품 불량으로 인한 반품은 반드시 스노우피크 고객센터(02)
            6203-1252)에 문의하셔야 처리가 가능합니다.
          </li>
          <li>
            2. 고객 변심으로 인해 반품을 원하실 경우에는 상품이 처음 상태와
            동일(박스 개봉 시 반품 불가)해야 하며 구매일로부터 7일 이내에 반송해
            주셔야만 100% 환불이 가능합니다.
          </li>
          <li>
            3.고객 변심으로 인한 반품접수는 좌측상단 메뉴선택 -[MY PAGE -
            주문목록 - 주문번호 클릭 후 하단]에서 반품요청 시 가능합니다.
            (인터넷 사이버 몰 이용 표준 약관 제15조 철회 부분)
          </li>
          <li>
            4. 반품/교환 주소 안내 : 경기도 파주시 조리읍 뇌조리 501번지
            스노우피크 코리아 02-6203-1252
          </li>
        </ol>
      </dd>
    </div>
    <input type="radio" name="accordion" id="accordion4" />
    <div>
      <dt>
        <label for="accordion4">반품/교환 택배 비용</label>
      </dt>
      <dd>
        <ol>
          <li>
            1. 물품에 이상이 있어 반품 및 교환을 원하시는 경우 택배비는
            스노우피크가 부담합니다.
          </li>
          <li>
            2. 고객 실수, 단순 변심 등으로 인한 반품 요청 시는 택배비가 고객님께
            청구되며, 상품 미개봉 시에만 반품 가능합니다.
          </li>
          <li>
            3. 스노우피크 패키지 상품을 구매하셨을 경우 문제의 상품만 교환이
            가능하며 만약 반품 시에는 전 구성 상품을 처음과 동일한 상태로 반품해
            주셔야 합니다.
          </li>
        </ol>
      </dd>
    </div>
    <input type="radio" name="accordion" id="accordion5" />
    <div>
      <dt>
        <label for="accordion5">환불 안내</label>
      </dt>
      <dd>
        <ol>
          <li>
            1. 환불을 원하시는 경우 : 물건이 이미 출고된 경우에는 반품 처리 접수
            후 상품이 회수됨과 즉시 환불해드립니다.
          </li>
          <li>
            2. 다른 상품과 교환을 원하시는 경우 : 수령하신 날로부터 7일 이내인
            경우 처리해 드리며 상품 미개봉 시에만 가능합니다. <br />
            또한 단순 변심의 경우에 발생하는 제반 비용에 대해서는 고객님께서
            부담해 주셔야 합니다.
          </li>
        </ol>
      </dd>
    </div>
  </dl>
</article>
`;

export const ProductDetailContent = (
  props: ComponentPropsWithRef<typeof Tabs>,
) => {
  return (
    <Tabs
      defaultValue="content1"
      fullWidth
      className={styles['product-detail-content']}
      {...props}
    >
      <TabsList>
        <TabsTrigger value="content1">제품상세</TabsTrigger>
        <TabsTrigger value="content2">특징</TabsTrigger>
        <TabsTrigger value="content3">사양</TabsTrigger>
        <TabsTrigger value="content4">배송/반품/교환</TabsTrigger>
      </TabsList>
      <TabsContent className={styles['tab-content']} value="content1">
        <ReadMore>
          <div
            className="editor-content"
            dangerouslySetInnerHTML={{ __html: productDetailTemplate }}
          />
        </ReadMore>
      </TabsContent>
      <TabsContent className={styles['tab-content']} value="content2">
        <div
          className="editor-content"
          dangerouslySetInnerHTML={{ __html: characterTemplate }}
        />
      </TabsContent>
      <TabsContent className={styles['tab-content']} value="content3">
        <div
          className="editor-content"
          dangerouslySetInnerHTML={{ __html: specTemplate }}
        />
        <div className={styles['spec-content']}>
          <Anchor href="/" variant="outline">
            사용설명서 다운로드 <DownloadIcon size="2.4rem" />
          </Anchor>
          <Paragraph size={2}>상품에 대해 더 궁금한 점이 있으신가요?</Paragraph>
          <Anchor href="/" variant="outline">
            상품 문의하기
            <AnswerIcon size="2.4rem" />
          </Anchor>
        </div>
      </TabsContent>
      <TabsContent className={styles['tab-content']} value="content4">
        <div dangerouslySetInnerHTML={{ __html: deliveryTemplate }} />
      </TabsContent>
    </Tabs>
  );
};
