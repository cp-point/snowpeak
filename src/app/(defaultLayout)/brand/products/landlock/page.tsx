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

const Landlock = () => {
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
            <h3 className={styles['head-title']}>랜드록</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/landlock-product-pc.webp"
            alt="랜드록"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              스노우피크 역사상 가장 큰 규모를 자랑하며, 패밀리 캠퍼들 사이에서
              압도적인 인기를 누리고 있는 랜드록.
              <br />
              <br />이 웅장한 사각형 실루엣은 ‘아이들의 성장에도 대응할 수 있는
              대형 쉘터’라는 개념으로 설계되었습니다. 성인 2명, 아이 3명이
              쾌적하게 머물 수 있도록 고려되었으며, 자연 속에서도 집과 같은
              공간을 만들어줍니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/landlock-1-pc.webp"
                alt="랜드록"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              캠핑에서는 갑작스러운 날씨 변화에 직면할 수도 있습니다. 랜드록은
              거실과 침실이 일체형으로 설계된 대형 쉘터로, 예상치 못한 기상
              변화에도 적응할 수 있도록 만들어졌습니다. 또한, 일체형 구조 덕분에
              번거로운 설치 과정 없이 빠르게 조립할 수 있으며, 강풍에도 견딜 수
              있도록 구조적으로 정교하게 설계되었습니다.
              <br />
              <br />이 설계 방식은 ‘더 이상의 프레임워크는 없다’라고 개발자들
              사이에서 회자될 정도로 완성도가 높으며, 설치 편의성, 내풍성, 파손
              위험, 주거성, 사용 편의성, 비용까지 모든 요소가 균형 잡힌 궁극의
              2룸 쉘터로 평가받고 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/landlock-2-pc.webp"
                alt="랜드록"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              ‘아이가 점점 자라면서 현재 사용 중인 쉘터가 좁아지고 있다.’ <br />
              이러한 사용자들의 피드백을 계기로, 아이들의 성장에도 충분히 대응할
              수 있는 더 넓은 주거 공간을 갖춘 2룸 쉘터 개발이 시작되었습니다.
              <br />
              <br />
              개발자들은 기존의 &apos;리빙쉘&apos;을 기반으로 새로운 도전을
              시도했습니다. 일체형 구조로 설계한 이유는 설치 시간을 대폭 단축할
              수 있고, 식사부터 취침까지 모든 활동을 쉘터 내에서 해결할 수
              있으며, 아이들이 낮잠을 자는 동안 부모가 안심하고 리빙 공간에서 쉴
              수 있도록 하기 위함이었습니다. 이러한 설계 방식은 가족과 함께하는
              시간과 공간을 소중히 여기는 캠핑의 본질을 담고 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/landlock-3-pc.webp"
                alt="랜드록"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              어린아이가 있는 패밀리 캠퍼들은 짐이 많아질 수밖에 없습니다. 이를
              고려해 충분한 공간을 제공하면서도, 일반적인 캠핑 사이트에 맞는
              크기로 설계되었습니다. 대부분의 캠핑 사이트는 정사각형 또는
              직사각형 형태를 띠고 있기 때문에, 랜드록은 승용차와 나란히 배치할
              수 있도록 직사각형 구조로 디자인되었습니다.
              <br />
              <br />
              기존의 ‘텐트 + 타프’ 조합은 줄을 연결하는 공간이 필요해 효율성이
              떨어지는 단점이 있었지만, 랜드록은 직사각형 구조 덕분에 사이트
              공간을 최대한 효율적으로 활용할 수 있도록 설계되었습니다.
              <br />
              <br />
              또한, 4인용 테이블을 상황에 따라 확장할 수 있고, 취침용 이너룸을
              제거하면 대규모 인원을 수용하는 쉘터로 변신할 수 있습니다. 이 설계
              덕분에 캠핑장에서 만난 아이들이 함께 놀고, 밤에는 가족 간 교류의
              장이 될 수도 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/landlock-4-pc.webp"
                alt="랜드록"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              랜드록의 가장 큰 특징 중 하나는 스퀘어 형태의 실루엣입니다. 이
              구조 덕분에 아이를 안은 채로도 출입이 쉽습니다. 또한, 성인이 서
              있어도 답답함 없는 높은 천장과 개방감 있는 공간 덕분에 쾌적한
              주거성을 제공합니다. 이너룸도 사각형 구조로 설계되어 있어 아이들의
              옷을 갈아입힐 때도 불편함이 없으며, 높은 천장 덕분에 가족 모두가
              편안하게 잠을 잘 수 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/landlock-5-pc.webp"
                alt="랜드록"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              랜드록은 스노우피크의 쉘터 중 가장 크며, 전체 길이는 6m가
              넘습니다. 측면이 직립한 사각형 형태이기 때문에 바람의 영향을
              직접적으로 받을 수밖에 없습니다. 이를 해결하기 위해 새로운
              프레임워크(골조) 개발이 핵심 과제가 되었습니다. 개발 과정에서
              바람에 의해 가장 큰 힘이 가해지는 지점이 천장이라는 점이
              밝혀졌습니다. 이 힘을 직접 받는 부분이 바로 릿지 폴입니다.
              <br />
              <br />
              기존의 일반적인 쉘터들은 릿지 폴을 휘어 고정하는 방식을
              사용했지만, 랜드록처럼 대형 쉘터에서는 이 방식이 프레임 파손의
              원인이 될 수 있다는 점이 밝혀졌습니다. 이에 따라 릿지 폴의 휨을
              최소화한 프레임워크로 변경하여 압도적인 강도를 확보하는 데
              성공했습니다. 또한 최소한의 프레임만 사용하여 설치 시간을
              단축하면서도 내구성을 유지할 수 있도록 설계했습니다. 프레임을
              늘리면 강도는 확보되지만, 가격 상승과 파손 위험 증가라는 단점이
              생기므로 적은 수의 프레임으로도 높은 강도를 유지하는 것이 핵심
              요소였습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/landlock-6-pc.webp"
                alt="랜드록"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              랜드록은 설치 편의성, 내풍성, 주거성, 사용 편의성, 가격까지 모든
              요소가 균형 잡힌 스탠다드 쉘터입니다. 출시 이후 몇 가지 디테일한
              개선은 이루어졌지만, 프레임워크 자체는 변하지 않고 여전히 많은
              사용자들에게 사랑받고 있습니다. 이는 곧, 랜드록이 비바람으로부터
              캠퍼들을 보호하는 ‘신뢰할 수 있는 쉘터’이자 오랜 시간 동안 많은
              사용자들에게 사랑받아 온 스탠다드 모델이라는 증거입니다.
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

export default Landlock;
