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

const Fireplace = () => {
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
            <h3 className={styles['head-title']}>화로대</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/fireplace-product-pc.webp"
            alt="화로대"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              1996년에 첫 출시된 이후, 스노우피크의 대표적인 제품 중 하나가 된
              화로대. 네 장의 패널로 구성된 역사각뿔 형태의 간단한 구조와 높은
              열을 견딜 수 있는 강력한 사양, 조립이 필요 없는 간단한 개폐
              시스템을 자랑합니다. 사용할수록 멋스러움이 더해지며, 사용자의
              추억을 함께 쌓아가는 일생의 동반자라 부를 만한 기어입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/fireplace-1-pc.webp"
                alt="화로"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              지금은 여러 브랜드에서 화로대가 판매되고 있지만, 그 선구자는
              스노우피크였습니다.
              <br />
              모닥불을 즐기기 위한 모닥불대는 캠퍼들의 규칙이 되었고, 점차
              매너로 자리 잡았습니다.
              <br />
              <br />
              2021년에는 굿디자인·롱라이프 디자인상을 수상했습니다. 롱라이프
              디자인상은 10년 이상 지속적으로 제공되고 있으며, 앞으로도 디자인의
              모범이 될 수 있는, 시대를 초월한 표준으로 남을 제품, 건축, 콘텐츠,
              서비스를 대상으로 합니다. 이 화로대가 탄생한 배경에는 압도적인
              열정이 깃들어 있습니다. 그 스토리를 소개합니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/fireplace-2-pc.webp"
                alt="화로"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              화로대의 개발의 계기는 90년대 초반으로 거슬러 올라갑니다. 당시에는
              맨땅이 드러난 캠핑장이 많았고, 모닥불을 땅에서 직접 피우는 것이
              당연한 것으로 여겨졌습니다. 돌을 이용한 효율적인 화로 만들기나 흙
              위에서 불을 피우는 방법 등이 캠핑 교본에 적혀 있던 시절이었습니다.
              <br />
              <br />
              그러나 오토캠핑 붐이 찾아오면서 잔디가 잘 정비된, 직화 금지
              캠핑장이 다수 생겨났습니다. 규칙을 지키지 않고 땅에 불을 피우는
              캠퍼들이 끊이지 않았고, 우리는 촬영 등으로 많은 캠핑장을 방문할
              때마다 검게 그을린 처참한 모닥불 자국을 보고 불편함을 느꼈습니다.
              “자연에 훼손시키지 않고 모닥불을 즐길 수 있는 기어”라는 명확한
              개념 하에 개발자의 새로운 도전이 시작되었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/fireplace-3-pc.webp"
                alt="화로"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              개발이 시작되고 얼마 지나지 않아 역사각뿔 형태의 스타일이 구상에
              떠올랐습니다. 불이 타오르는 공간은 밖으로 열려 있는 형태가 가장
              적합하고, 수납을 고려해 접어서 휴대할 수 있어야 한다는 점에서 필수
              요소들을 모두 고려한 결과였습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/fireplace-4-pc.webp"
                alt="화로"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              최종적으로 만들어진 기어는 삼각형 스테인리스 패널을 다리 역할을
              겸한 파이프로 둘러싸고, 같은 형태의 패널을 네 장 연결하는 매우
              간단한 구조였습니다. 얇게 접어두었다가 사용할 때는 열어서 지면에
              두기만 하면 되는 간단한 세팅이 가능해졌습니다. 개발이 막바지에
              다다랐을 때, 내구성을 시험하기 위한 검증을 여러 번 반복했고, 결국
              1.5mm 두께의 스테인리스 소재가 채택되었습니다. 사실 마지막
              검증에서 사용된 샘플은 현재 모델보다 더 얇고 가벼운 사양으로
              제작되었습니다.
              <br />
              <br />
              그러나 샘플을 가지고 마치 캠프파이어처럼 과도한 내열 실험을 했을
              때, 약 1시간 후에 샘플을 꺼내보니 스테인리스 소재가 울퉁불퉁해지고
              예상을 넘는 변형이 확인되었습니다. 판 두께를 더 두껍게 만들면
              무거워지겠지만, 개발자는 주저하지 않았습니다. 모닥불이나 숯불의
              고온을 견디고 평생 사용할 수 있는 매우 튼튼한 사양을 원했기
              때문입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/fireplace-5-pc.webp"
                alt="화로"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              “모닥불은 땅에서 피워야 제맛인데, 왜 화로대를 사용해야 하지!?”
              <br />
              1996년, 스노우피크는 화로대를 출시했지만 시장에서는 많은 캠퍼들이
              모닥불대에 대해 부정적인 반응을 보였습니다. 그러나 그 와중에도
              스노우피크의 철학에 공감하고 화로대를 받아들여주는 캠퍼들이
              있었습니다. 해마다 판매량은 늘었고, 우리의 신념이 옳았다는 것이
              증명되었습니다. 그리고 이제는 모닥불을 즐기는 캠퍼들의 상식이
              되었고, 매너로 자리 잡았습니다. 스노우피크의 화로대가 시대를
              창조한 순간이었습니다.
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

export default Fireplace;
