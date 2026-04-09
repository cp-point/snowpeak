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

const SolidStake1995 = () => {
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
            <h3 className={styles['head-title']}>솔리드 스테이크 / 1995년</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/solid-stake-1995-product-pc.webp"
            alt="솔리드 스테이크 / 1995년"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              1988년, 스노우피크의 첫 타프 출시 이후 6년 뒤 210D의 타프가 나오며
              타프를 지탱하는 폴에 대한 연구가 본격적으로 시작되었습니다.
              개발자들은 &apos;윙 폴&apos;을 개발하던 중 비와 바람의 충격이
              폴에서 로프, 그리고 펙까지 전달되는 것을 발견합니다. 개발자들에게
              ‘강력한 펙의 개발’이 새로운 과제로 떠올랐습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/solid-stake-1995-1-pc.webp"
                alt="솔리드 스테이크 / 1995년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              많은 가설과 필드에서의 검증을 통해 우리는 흙, 모래, 자갈 어떤
              지면에서든 강력한 펙이 될 수 있는 &apos;단조&apos;방식의 제작을
              택했습니다. 단조란 고열에서 달군 강철을 두드려 높은 강도의 펙을
              만들어내는 일입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/solid-stake-1995-2-pc.webp"
                alt="솔리드 스테이크 / 1995년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              해머와 접촉하는 펙헤드는 타원형으로 살짝 돌출되어 있습니다. 이는
              해머의 타점으로서, 해머가 미끄러지지 않고 펙을 잘 칠 수 있게
              됩니다. 내려치는 힘으로 펙은 지면에 단단히 박히게 됩니다. 펙의
              고리도 함께 박히며 펙이 회전하거나 로프가 빠지는 것을 막아줍니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/solid-stake-1995-3-pc.webp"
                alt="솔리드 스테이크 / 1995년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              솔리드 스테이크가 나타나며 펙이 소모품이라는 인식이 바뀌게 됩니다.
              바위도 부수는 힘, 오랫동안 쓸 수 있는 강한 내구성. 어느 필드에서도
              든든한 솔리드 스테이크는 이렇게 만들어졌습니다.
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

export default SolidStake1995;
