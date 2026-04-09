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

const Tramezzino = () => {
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
            <h3 className={styles['head-title']}>트라메지노</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/tramezzino-product-pc.webp"
            alt="트라메지노"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              트라메지노는 이탈리아어로 ”샌드위치를 끼우다“라는 의미입니다.
              다양한 재료를 넣어 한 번에 두 개의 핫 샌드위치를 만들 수 있는
              구조입니다. 본체는 열전도율이 뛰어난 알루미늄 다이캐스트로
              만들어졌으며, 가볍게 구워진 빵의 바삭한 식감을 쉽게 즐길 수
              있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/tramezzino-1-pc.webp"
                alt="트라메지노"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              핫 샌드위치 뿐만 아니라 밥을 끼운 라이스버거, 핫케이크 등 다양한
              요리에 쓸 수 있으며 접히는 핸들 구조 덕에 휴대가 간편하고, 조리 후
              쉽게 정리할 수 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/tramezzino-2-pc.webp"
                alt="트라메지노"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              1999년, 스노우피크의 스태프들은 Snow Peak Way’를 진행하고
              있었습니다. 쌀쌀한 날씨 속에서 따뜻한 아침 식사를 원했던
              스태프들은 핫 샌드위치 메이커를 찾기 위해 도시로 향했습니다. 여러
              상점을 돌며 다양한 제품을 구매해 사용해 보았지만 모두
              불만족스러웠습니다.
              <br />
              <br />이 경험을 바탕으로 ‘더 사용하기 쉽고, 맛있는 핫 샌드위치를
              만들 수 있는 핫 샌드위치 메이커가 필요하다’는 사용자 시점에서
              개발이 시작되었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/tramezzino-3-pc.webp"
                alt="트라메지노"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              맛있는 핫 샌드위치를 만들기 위해서는 열을 잘 전달하고, 눌어붙지
              않게 하는 것이 중요합니다. 이를 위해 본체의 두께와 소재에 대한
              연구가 필요했습니다. 알루미늄 다이캐스트를 채택한 이유는 열전달이
              우수하고, 음식 전체를 균형 있게 가열할 수 있었기 때문입니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/tramezzino-4-pc.webp"
                alt="트라메지노"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              다만, 알루미늄 다이캐스트는 제조 공정에 따라 조직 밀도가 달라지기
              때문에, 열효율과 가공의 균형을 맞추는 것이 매우 복잡했습니다.
              하지만 장인의 기술로 문제를 원만히 해결했고, 원하는 제품 품질에
              다다랐습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/tramezzino-5-pc.webp"
                alt="트라메지노"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              또한 특히 신경 쓴 부분은 착탈을 가능하게 하는 두 개의 클립
              부분이었습니다. 어느 정도 열리면 스토퍼가 걸리고, 중간에 분리할 수
              있는 구조를 주물로 표현하려고 했습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/tramezzino-6-pc.webp"
                alt="트라메지노"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              휴대성을 높이기 위해 손잡이를 짧게 만들고, 열이 손잡이에 닿지
              않도록 대나무 소재를 사용하였습니다. 손잡이는 폴딩 기능을 추가해
              사용하지 않을 때는 본체에 붙일 수 있는 컴팩트한 형태를
              실현했습니다. 출시 이후 20년 이상의 롱 셀러 제품은 이렇게
              탄생했습니다.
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

export default Tramezzino;
