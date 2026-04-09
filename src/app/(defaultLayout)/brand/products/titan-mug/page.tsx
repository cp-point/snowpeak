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

const TitanMug = () => {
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
            <h3 className={styles['head-title']}>티타늄 머그</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/titan-mug-product-pc.webp"
            alt="티타늄 머그"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              티타늄 소재로 컵을 만든다는 것은 개발 당시에만 해도 새로운
              발상이었습니다. 티타늄은 낮은 열전도율과 고온에서 물러지지 않는
              특성 때문에 가공이 어려웠습니다. 그러나 가볍고, 금속 냄새가 없고,
              잘 녹슬지 않는 티타늄은 항상 신소재를 추구하는 스노우피크에게
              이상적인 소재였습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/titan-mug-1-pc.webp"
                alt="티타늄 머그"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              대부분의 금속은 금형을 활용한 프레스 작업으로 만들어지지만
              티타늄은 그 견고함으로 인해 균등하게 늘어나지 않고, 단순히
              압력만을 가하면 비틀어지거나 끊어지고 또 구멍이 생기고 맙니다.
              하지만 우리는 훌륭한 파트너인 츠바메 산조 장인의 기술로 이 난제를
              극복했습니다. 티타늄은 판재에 바르는 기름, 금속의 재질, 프레스
              기계의 작동 속도 등 모든 것을 조정하며 작업이 이루어져야 합니다.
              이때 필요한 건 경험과 직감. 장인은 제품을 보며 품질의 아주 작은
              변화도 알아차리고 프레스 기계를 미세하게 조정하며 작업을
              진행합니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/titan-mug-2-pc.webp"
                alt="티타늄 머그"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              다음 과제는 손잡이의 수납성과 그립감이었습니다. 수납성이 뛰어난
              접이식 손잡이로, 손에 쥐었을 때 안정적일 것. 이를 위해 보통
              손잡이에 4개의 곡면 처리를 한다면, 8개의 곡면 처리로 손가락이
              손잡이를 감쌀 수 있는 구조적인 장치를 만들었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/titan-mug-3-pc.webp"
                alt="티타늄 머그"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              손잡이를 옆에서 보면 일직선이 아니라 위쪽이 벌어지는 형태로
              부착되어 있습니다. 따라서 양쪽의 손잡이를 잡으면 위쪽에 조금의
              공간이 생깁니다. 바로 그 빈 공간이 그립감으로 이어집니다. 컵
              본체와 손잡이가 마찰될 때의 마모를 최소화하기 위해 손잡이도
              티타늄으로 만들었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/titan-mug-4-pc.webp"
                alt="티타늄 머그"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              1호 제품에서 거의 변하지 않은 심플한 모양으로 전 세계 캠퍼들이
              애용하고 있는 스노우피크의 티타늄 머그. 지금의 티타늄 머그에도
              금속 가공의 놀라운 기술과 장인의 혼이 담겨 있습니다.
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

export default TitanMug;
