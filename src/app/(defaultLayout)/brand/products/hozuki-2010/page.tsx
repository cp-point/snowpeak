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

const Hozuki2010 = () => {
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
            <h3 className={styles['head-title']}>호즈키 / 2010년</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/hozuki-2010-product-pc.webp"
            alt="호즈키 / 2010년"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              2008년 가을, 호즈키 개발이 시작됐습니다. LED가 보편화되며 2005년
              경 아웃도어 씬에도 LED 제품이 등장했습니다. 다만 랜턴의 연료가 LPG
              가스에서 건전지로 대체된 것에 그쳤습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/hozuki-2010-1-pc.webp"
                alt="호즈키 / 2010년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              개발자는 안전하게 사용할 수 있다는 LED의 장점에서 더 나아가 ‘텐트
              안에서 가족과 잠들기 전 즐거운 시간’을 보낼 수 있도록 이너 텐트의
              천장에 매달 수 있는 랜턴을 만드는 것을 목표로 했습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/hozuki-2010-2-pc.webp"
                alt="호즈키 / 2010년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              당시의 램프는 무겁고 차가운 인공적인 빛으로, 매달아 사용하면 가장
              빛이 필요한 바로 아래 공간이 오히려 어두워지곤 했습니다. 텐트 안을
              아늑하게 밝히기 위해 ‘호즈키’, 우리말로는 ‘꽈리’라는 가지에
              매달리는 식물에서 아이디어를 얻었습니다.
              <br />
              <br />
              주황색 주머니처럼 생긴 껍질 안의 작고 동그란 열매를 따라 초기
              모델은 흰색에 주황색 포인트가 있는 디자인으로 만들어졌습니다. 당시
              스포티하고 제법 투박했던 캠핑 랜턴 시장에 새로 등장한 호즈키는
              둥글고, 부드럽고, 하얗고, 귀여웠습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/hozuki-2010-3-pc.webp"
                alt="호즈키 / 2010년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              대부분 조명은 효율이 좋고 밝은 하얀색 빛을 사용합니다. 그러나
              개발자는 호즈키로 따뜻하고 평화로운 분위기를 만들기 위해 노을을
              닮은 주황색 빛을 택했습니다. 이 제품의 진가는 조명이 만들어내는
              분위기에 있다고 생각한 것입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/hozuki-2010-4-pc.webp"
                alt="호즈키 / 2010년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              프로토 타입을 제작해 다른 이들에게 선보였습니다. 대부분 호평을
              했지만, 야마이 토오루만은 달랐습니다.
              <br />
              <br />
              자연에서의 빛이 이렇게 일정할 수 있을까?
              <br />
              너무 인위적인 것 아닌가?
              <br />
              촛불처럼 불꽃이 바람에 흔들릴 수는 없을까?
              <br />
              <br />
              전기로 만들어낸 빛이 자연과 호응한다는 혁신적인 아이디어가 세상에
              나온 순간이었습니다. 개발자는 바람을 감지하는 센서를 추가했고, 집
              정원의 나무에 호즈키를 매달아 빛의 패턴을 연구했습니다. 호즈키만
              바라보다가 어느새 아침을 맞이한 날도 있었습니다. 전대미문의 바람에
              흔들리는 랜턴은 이렇게 만들어졌습니다.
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

export default Hozuki2010;
