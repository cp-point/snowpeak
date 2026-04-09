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

const LivingShell = () => {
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
            <h3 className={styles['head-title']}>리빙쉘</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/living-shell-product-pc.webp"
            alt="리빙쉘"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              1998년, 사용자의 열렬한 요구에 의해 탄생한 베스트셀러 쉘터, 그것이
              리빙쉘입니다.
              <br />
              사방에 패널을 설치해 바람과 비, 냉기의 침입을 최대한 막아주며,
              <br />
              사계절 내내 쾌적하게 지낼 수 있도록 설계된 스노우피크 최초의
              쉘터입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/living-shell-1-pc.webp"
                alt="리빙쉘"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              1998년에 열린 Snow Peak Way. 유저들과 함께 모닥불을 둘러싸고
              이야기를 나누었습니다.
              <br />
              애용하고 있는 제품과 신상품 개발 요구, 품질이나 가격 등 다양한
              이야기를 나누던 중, 한 유저의 눈물 어린 호소가 있었습니다.
              “한겨울에도 타프와 텐트로 지내야 해서 너무 추워서 견딜 수가
              없어요.”라는 내용이었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/living-shell-2-pc.webp"
                alt="리빙쉘"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              타프와 텐트로 쾌적한 캠핑 스타일을 제안하며 캠핑 문화가 성숙해지던
              90년대 후반, 비수기로 여겨지던 겨울에도 캠핑을 즐기는 캠퍼들이
              늘어나고 있었습니다. 다른 유저들 역시 “추운 겨울에도 따뜻하고
              여유롭게 지낼 수 있는 쉘터를 만들어주세요.”와 같은 요구가 끊이지
              않았습니다. 웨이가 종료된 후, 현재 회장인 야마이 토오루는 곧바로
              스노우피크 최초의 쉘터 개발을 지시했습니다. 여름에는 메쉬 패널로
              시원하게, 겨울에는 풀 패널로 바깥 공기를 차단. 곧바로 상품화를
              목표로 개발이 시작되었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/living-shell-3-pc.webp"
                alt="리빙쉘"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              리빙쉘은 대형 도어 패널과 메쉬 패널을 갖추고 있어, 풀 메쉬 또는 풀
              오픈 상태로 뛰어난 통기성을 자랑합니다. 본체 양측면에도 각각 두
              개의 삼각 메쉬와 중앙에 대형 메쉬 패널이 있어, 통기성을 향상시켜
              더위에 대응할 수 있게 했습니다. 또한 폴을 사용해 타프처럼 펼쳐
              주방 공간이나 개방적인 공간을 확보할 수 있습니다. 그리고 겨울에는
              앞뒤의 대형 패널, 양측의 메쉬 패널을 풀 클로즈하여 바깥 공기를
              차단하면서도 따뜻하고 쾌적한 거주 공간을 목표로 했습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/living-shell-4-pc.webp"
                alt="리빙쉘"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              대형 쉘터의 프레임 구조는 텐트보다 더 엄격한 설계를 요구합니다. 돔
              형태의 텐트와 비교했을 때, 쉘터의 형태는 세로로 긴 박스 형태가
              많아 정면과 측면의 크기 차이가 발생해 바람의 영향을 받기 쉬운 면이
              생기게 됩니다. 따라서 쉘터의 경우, 정면과 측면을 나눠서 생각하고,
              특히 측면에서 받는 바람을 견딜 수 있는 구조로 프레임워크를 설계할
              필요가 있었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/living-shell-5-pc.webp"
                alt="리빙쉘"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              리빙쉘의 측면을 보면 A프레임과 C프레임으로 총 4개의 프레임으로
              구성된 것을 알 수 있습니다. 허브(연결 부품)를 사용한 이중 프레임을
              채택한 쉘터의 경우, 측면에 보이는 프레임 수보다 천장의 프레임 수가
              더 중요합니다. 이는 측면에서 받은 바람으로 구조가 기울어졌을 때,
              천장에 힘이 집중되기 때문입니다. 리빙쉘의 천장 프레임 수는 3개로
              설정되어 있으며, 그 3개의 천장 프레임이 기초가 되어 구조를
              유지하고 있습니다. 강도를 확보하기 위해서라면 프레임을 추가하여
              간단히 해결할 수 있지만, 부품이 많아지면 가격에 영향을 미치고,
              파손 위험도 높아지게 됩니다. 또한 설치가 번거롭거나 무거워서
              휴대가 어려워진다면 문제가 됩니다. 짧은 시간 안에 설치할 수
              있도록, 사용하는 프레임 수는 최소한으로 설계할 필요가 있었습니다.
              리빙쉘을 위해 개발된 이 단순하면서도 강도가 높은 프레임 구조는
              현재 스노우피크의 쉘터에도 계승되고 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/living-shell-6-pc.webp"
                alt="리빙쉘"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              2000년, 모닥불 토크에서 이야기했던 유저는 자신이 진정으로 원했던
              제품 개발 요청이 실제로 형태를 갖추어 Snow Peak Way에 세팅된 것을
              보고 감동했습니다. “아, 이게 우리가 하고 싶었던 일이구나.”
              스노우피크의 직원들도 그 자리에서 큰 감동을 받았습니다.
              “만들어줘서 고마워요.”라는 유저들의 감사 인사를 받으며,
              스노우피크가 나아갈 방향은 유저들의 미소에서 시작된다는 것을
              모두가 실감하는 순간이었습니다. 그것이 스노우피크의 길입니다.
              <br />
              <br />
              언제나 유저의 미소를 만드는 것. 결코 변하지 않을 이 가치는 Snow
              Peak Way에서 태어나 사용자의 목소리를 중요시하는 사고방식을 통해
              리빙쉘이라는 기어로 구체화되었습니다. 스노우피크가 유저와
              함께하는, 세계에서 드문 오픈된 제조 집단으로 불리는 이유입니다.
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

export default LivingShell;
