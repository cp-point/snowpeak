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

const GigapowerStoveG = () => {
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
            <h3 className={styles['head-title']}>원 액션 테이블</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/one-action-table-product-pc.webp"
            alt="원 액션 테이블"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-copy']}>
              아름다운 대나무 집성재 테이블 탑. <br />
              다양한 장면에 적합한 폴딩 테이블.
            </p>
            <p className={styles['list-description']}>
              접이식이기 때문에 원하는 장소로 쉽게 운반할 수 있으며, 한 번
              펼치기만 하면 거실 공간이 만들어집니다. 두 개, 세 개를 나란히 두면
              여러 사람이 사용할 수 있는 다이닝 테이블이 됩니다. 테이블 상판에는
              부드러운 촉감과 내구성, 밝은 색감의 아름다움을 겸비한 대나무
              집성재를 채택했습니다. 캠핑 장면뿐 아니라 거실, 정원, 테라스 등
              장소에 구애받지 않는 디자인이 뛰어난 폴딩 테이블은 1998년 출시
              이후 오랜 시간 사랑받아온 대표적인 테이블입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/one-action-table-1-pc.webp"
                alt="원 액션 테이블"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              원액션 테이블은 이름 그대로, 상판을 서서히 펼치면 상판 사이에서
              X자 다리가 나타나는 혁신적인 시스템을 갖추고 있습니다. 그 덕에
              공간을 많이 차지하지 않고, 빠르고 간편한 설치와 철수가 가능합니다.
              <br />
              <br />
              마주 앉아 두 사람이 사용하기에 적당한 스탠다드 타입과, 네 사람이
              여유롭게 식사나 대화를 즐길 수 있는 롱 타입. 지면에서 400mm 높이로
              사이드 테이블로 적합한 세 가지 종류를 준비했습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/one-action-table-2-pc.webp"
                alt="원 액션 테이블"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={`${styles['list-copy']} ${styles.left}`}>
              개발자들 사이에서 오랜 시간 구상된 개폐 기능.
              <br />
              구조적으로도 강한 안정성.
            </p>
            <p className={styles['list-description']}>
              두 개의 상판을 여는 동작만으로 내부에서 다리가 동기화되어 나타나
              세팅이 완료되는 원액션 테이블. 마치 팝업 책같은 놀라운 시스템은
              개발자들 사이에서 오랫동안 구상되어 온 것입니다. 접이식 테이블은
              여전히 불안정한 제품이 많고, 고정된 테이블보다 강도가 떨어진다는
              고정 관념이 있지만, 원액션 테이블은 그 개념을 뒤집었습니다. X형
              프레임 구조는 탄력이 있어 힘을 효과적으로 분산시키므로 구조적으로
              강하고, 수직형 다리와 비교해 하중에 대해 견고함을 자랑합니다. 또한
              접기 쉬운 장점도 있어, 진정으로 아웃도어를 위해 탄생한 테이블이라
              할 수 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/one-action-table-3-pc.webp"
                alt="원 액션 테이블"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={`${styles['list-copy']} ${styles.left}`}>
              1mm의 오차도 허용하지 않는 X형 프레임 구조는 극도로 어려웠습니다.
            </p>
            <p className={styles['list-description']}>
              X형 다리의 개폐 시스템은 조금이라도 오차가 생기면 기능하지 않으며,
              한 부품의 치수가 1mm라도 변하면 모든 치수를 다시 계산해야 했기에
              구상부터 실제 양산에 이르기까지 극도로 어려운 과정을 거쳤습니다.
              종이로 만든 미니어처 샘플 제작부터 시작된 개발은 설계대로 개폐
              기구가 작동하는지 실험하면서 진행되었습니다. 이후 실제로 가동
              샘플을 제작해 반복적인 검증을 통해 문제점을 해결하며 나아갔습니다.
              위 사진은 가동 샘플부터 최종 양산 샘플까지의 과정인데, 양산까지
              1년이 소요되었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/one-action-table-4-pc.webp"
                alt="원 액션 테이블"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={`${styles['list-copy']} ${styles.left}`}>
              구상에서부터 4년. 개발자의 혼과 공장 장인의 고생 끝에 출시.
            </p>
            <p className={styles['list-description']}>
              1998년, 원액션 테이블을 출시했지만, 출시 당시 시장 반응은 의외로
              미미했습니다. 전시만으로는 이 특징을 전달할 수 없었습니다. 그래서
              신제품 전시회에 개발 담당자와 영업 직원이 참석해 방문한 사용자에게
              설치와 철수의 연동된 흐름을 보여주며 제품을 소개했고, 순식간에
              인기 제품이 되었습니다. 사용자 한 사람 한 사람의 의견에 귀를
              기울이고, 또한 직원 스스로 제품에 담긴 마음을 전하듯 정성스럽게
              전달하는 모습은 유일무이한 구조를 갖춘 이 스테디셀러 제품이 많은
              사용자를 매료시키는 계기가 되었습니다.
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
          철저히 유저의 입장에서 생각하고
          <br />
          가설과 검증을 거쳐 제품을 개발한다.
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

export default GigapowerStoveG;
