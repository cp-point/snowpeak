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

const LowChair30 = () => {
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
            <h3 className={styles['head-title']}>로우체어30</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/low-chair-30-product-pc.webp"
            alt="로우체어30"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              집에서 사용하는 다이닝 테이블처럼 식사하기 편한 ’미들 스타일‘의
              테이블 높이는 660mm입니다. 눕거나 다리를 뻗어 마루처럼 편안하게 쉴
              수 있는 ’그라운드 스타일‘의 테이블 높이는 300mm입니다. 그 중간에
              해당하는 400mm의 테이블 높이가 딱 좋은 ’로우 스타일‘입니다. 이
              스타일을 대표하는 제품이 바로 로우체어 30입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/low-chair-30-1-pc.webp"
                alt="로우체어30"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              로우체어 30의 좌면 높이는 지상에서 30cm로 설정되어 있으며, 허리를
              감싸는 듯한 착석감은 마치 소파에 앉아 있는 것처럼 다리를 뻗고
              편안하게 앉을 수 있는 것이 특징입니다. 차에 실어 두고 다니면서,
              마음에 드는 풍경을 발견할 때마다 꺼내면 나만의 거실이 완성됩니다.
              로우체어 30에 앉아 멍하니 풍경을 바라보는 시간은 바쁜 일상에서
              마음과 의식을 해방시켜 줍니다. 시선이 낮아지면 실내에서는 공간이
              넓게 느껴지고, 야외에서는 꽃놀이를 하는 듯 자연을 가깝게 느낄 수
              있습니다. 이러한 로우체어 30이 탄생한 배경에는 압도적인 열정이
              숨어있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/low-chair-30-2-pc.webp"
                alt="로우체어30"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/low-chair-30-3-pc.webp"
                alt="로우체어30"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              폴딩식 체어를 개발할 때, 수납성과 착석감이 가장 중요하지만, 특히
              로우체어에 있어서는 이 두 가지를 모두 만족시키기가 쉽지 않습니다.
              수납성에 중점을 두면 착석감이 떨어지고, 착석감에 중점을 두면
              수납성에서 타협해야 하는 경우가 많습니다. 많은 제조업체는 수납
              구조부터 만들지만, 스노우피크는 착석감을 우선으로 한 후 수납성을
              추구했습니다. 세밀한 수치 계산을 통해 복잡하게 얽혀 있는 개폐
              동작을 어디에도 부딪히지 않고 수행할 수 있게 되었습니다. 만약
              1mm라도 설계가 어긋나면 성립되지 않는 구조입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/low-chair-30-4-pc.webp"
                alt="로우체어30"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              로우체어 30의 가장 큰 장점 중 하나는 폴딩 타입이면서도 앉았을 때
              최고의 편안함을 제공하는 설계입니다. <br />
              무릎 뒤에 닿는 각도, 허리 각도, 목을 기대기 쉽게 뒤로 기울어지는
              각도 등 사람이 편안하다고 느낄 수 있는 각도 설계 덕에 몸을 앞으로
              기울이는 작업을 할 때도 자연스러운 자세로 할 수 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/low-chair-30-5-pc.webp"
                alt="로우체어30"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              또한, 로우체어 30의 팔걸이에는 대나무 집성재를 사용하고 있습니다.
              개발 당시 팔걸이에 자연 소재를 사용하는 체어는 가정용으로는
              많았지만, 아웃도어용으로는 대부분 알루미늄이 쓰였습니다. 그러나
              앉았을 때 손이 닿는 부분에 자연 소재를 사용함으로써 편안함이
              확실히 생긴다는 것을 깨달았습니다. 이렇게 완성된 로우체어 30은
              착석감과 수납성, 그리고 형태의 아름다움을 모두 겸비하고 있어,
              개발자의 시각에서는 거의 기적에 가까운 제품이라고 할 수 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/low-chair-30-6-pc.webp"
                alt="로우체어30"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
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

export default LowChair30;
