import Image from 'next/image';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import styles from '@/features/brand/products/Products.module.scss';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { LongArrow } from '@/components/icons';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Brand', label: 'Brand', href: '#' },
  { id: '제품 철학', label: '제품 철학', href: '#' },
];

const LandStation = () => {
  return (
    <>
      <Main className={styles.main}>
        <TopArea className={styles['top-area']}>
          <TopAreaBreadcrumb
            data={breadcrumbData}
            className={styles.breadcrumb}
          />
        </TopArea>
        <MainContainer maxWidth="140rem">
          <PageHeader className={styles['page-header']}>
            <PageHeaderLeft>
              <PageHeaderTitle size={2}>제품 철학</PageHeaderTitle>
            </PageHeaderLeft>
          </PageHeader>

          <div className={styles.head}>
            <h3 className={styles['head-title']}>랜드스테이션</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/land-station-product-pc.webp"
            alt="랜드스테이션"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              랜드스테이션은 단순한 타프가 아닙니다. 더운 날에는 벽면을 크게
              열어 바람과 강한 햇빛을 차단하고, 밤에는 지퍼를 닫아 완전히
              밀폐하여 쉘터처럼 작동합니다. 210cm의 메인 폴대 2개와 140cm의 서브
              폴대 2개로 자립하며, 각 패널의 연결부에 있는 지퍼를 이용해 다양한
              날씨 상황에 맞춰 쾌적한 공간을 연출할 수 있습니다. 타프 자체는
              단순한 천이지만, 프레임, 로프, 고리, 폴대를 활용하면 비바람이
              몰아칠 때 벽을 만들어 리빙 공간을 보호하거나 태양의 움직임에 따라
              그늘을 조성하는 등 무궁무진한 활용이 가능하다는 점에서, 계절에
              따라 자유롭게 변형할 수 있는 타프를 만들고자 하는 개발자의 열정이
              랜드스테이션 탄생의 원동력이 되었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/land-station-1-pc.webp"
                alt="랜드스테이션"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              개발 과정은 마치 종이접기를 하는 듯한 과정의 연속이었습니다.
              개발실은 실험 단계의 모형들로 가득 차 있었고, 한 장의 종이에 선을
              넣고 접었다 펼치기를 반복하며 점차 입체적인 구조물로 발전시켜
              나갔습니다. 이 과정은 타프를 설계 중이라는 것을 누구도 예상하지
              못할 정도였습니다.
              <br />
              <br />
              개발자는 가방 제작 경험이 풍부해 디자인, 패턴, 재단 등 다양한
              기술을 활용했습니다.
              <br />
              반복적으로 손으로 접고, 표시를 하며 모형을 만들어갔습니다.
              <br />
              <br />
              그렇게 만들어진 종이 모형은 부드러운 천으로 변하고, 나무판에
              대나무 막대를 이용해 고정한 뒤 펼칠 때와 완전히 닫았을 때의 동작을
              여러 번 확인하며 점검했습니다. 그렇게 완성된 첫 번째 샘플은
              기본적으로 훌륭한 결과물이었습니다. “이 샘플을 조금씩 조정하면
              새로운 타프가 될 것이다”라는 확신이 들었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/land-station-2-pc.webp"
                alt="랜드스테이션"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              이렇게 철저하게 타프의 기능성에 집중한 제품은 2007년,
              ‘랜드스테이션’이라는 이름으로 출시되었습니다. 하지만 사용자들에게
              새로운 개념의 타프가 받아들여지기까지는 시간이 필요했습니다.
              “어떻게 사용하나요?”, “사용법을 모르겠어요”라는 다양한 반응이
              이어졌습니다. 당시 스노우피크는 지금처럼 대형 매장이 없었고,
              타프를 전시할 공간도 부족해 사용자들에게 이 제품의 가능성을 제대로
              보여줄 수 없었습니다.
              <br />
              <br />
              이러한 상황에서 개발자는 직접 해법을 찾아 나섰습니다. 생생한
              사용자 경험을 전하기 위해 지퍼와 천을 충실히 재현한 모형을 제작해
              매장에 전시했습니다. 또한 캠핑 이벤트와 강연을 통해 랜드스테이션의
              기능을 직접 설명하며 사용자들이 제품을 경험할 기회를 만들었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/land-station-3-pc.webp"
                alt="랜드스테이션"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              새로운 타프의 가능성을 가장 먼저 알아본 사람들은 코어
              사용자들이었습니다. 그들은 캠핑장에서 이 제품을 보며 흥미를 보이기
              시작했고, 다양한 설치 이미지를 인터넷 게시판에 공유하면서 설치
              방법의 다양성을 널리 알렸습니다. 랜드스테이션의 아름다운 실루엣과
              무궁무진한 활용 가능성은 점점 입소문을 타며, 결국 많은 캠퍼들에게
              사랑받는 제품으로 자리 잡게 되었습니다. 지금도 캠핑장에서 창의적인
              방식으로 설치된 랜드스테이션을 보면, 단순한 타프 이상의 가치를
              가진 제품이라는 것을 실감할 수 있습니다.
            </p>
          </div>
        </MainContainer>
      </Main>
      <div className={styles.outro}>
        <div className={styles['outro-title']}>
          가설
          <span className={styles['outro-arrow']}>
            <LongArrow size="8rem" className={styles['outro-arrow-top']} />
            <LongArrow size="8rem" className={styles['outro-arrow-bottom']} />
          </span>
          검증
        </div>
        <p className={styles['outro-description']}>
          철저히 유저의 입장에서 생각하고 <br /> 가설과 검증을 거쳐 제품을
          개발한다.
        </p>
        <div className={styles['outro-actions']}>
          <Anchor size="large" href="#">
            목록
          </Anchor>
        </div>
      </div>
    </>
  );
};

export default LandStation;
