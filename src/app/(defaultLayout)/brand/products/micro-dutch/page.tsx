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

const MicroDutch = () => {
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
            <h3 className={styles['head-title']}>마이크로 더치</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/micro-dutch-product-pc.webp"
            alt="마이크로 더치"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              마이크로 더치는 귀여운 형태의 소형 더치오븐으로, 재료를 넣고 불에
              올리기만 하면 고기와 채소를 간단히 맛있게 조리할 수 있는
              제품입니다. 그릇처럼 그대로 식탁에 올릴 수 있어 캠핑뿐만 아니라
              가정에서도 애용되고 있으며, 다양한 요리를 손쉽게 준비할 수 있다는
              점에서 많은 사랑을 받고 있습니다. 마이크로 더치 팟, 캡슐, 오벌로
              구성된 세 가지 라인업은 각각 양파, 생선, 옥수수, 채소 등 소량의
              재료를 위한 독특한 디자인으로 다채로운 요리를 가능하게 합니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/micro-dutch-1-pc.webp"
                alt="마이크로 더치"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              더치오븐 요리는 캠핑의 상징으로 자리 잡았지만, 기존의 크고 무거운
              사이즈는 소량 요리에는 적합하지 않았습니다. 이를 보완하기 위해
              개발자는 1~2인을 위한 소형 타입의 더치오븐을 기획했습니다. 작은
              사이즈는 요리에 익숙하지 않은 사용자도 부담 없이 사용할 수 있도록
              했으며, 양파 한 개를 로스팅하거나 간단한 술안주를 만드는 등
              실용적인 활용 장면을 떠올리며 개발이 이루어졌습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/micro-dutch-2-pc.webp"
                alt="마이크로 더치"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              마이크로 더치는 기존 더치오븐 유저들 사이에서 특히 큰 사랑을
              받았습니다. 귀여운 형태와 실용성 덕분에 다양한 레시피가
              공유되었고, 사용자가 스스로 창의적인 요리를 개발하며 제품의 매력을
              확산시켰습니다. 메인 요리뿐만 아니라 사이드 메뉴, 디저트까지 활용
              범위가 넓어졌으며, 이러한 다양성은 마이크로 더치를 스노우피크를
              대표하는 제품으로 자리 잡게 했습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/micro-dutch-3-pc.webp"
                alt="마이크로 더치"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              이 제품은 간단한 양념과 조리로 재료 본연의 맛을 끌어내며, 채소를
              촉촉하고 부드럽게 완성할 수 있습니다. 또한 뚜껑 안쪽에 리브 가공이
              되어 있어 철판처럼 사용할 수 있어, 고기나 생선에 예쁜 그릴 자국을
              내거나 기름기를 줄이는 데도 활용할 수 있습니다. 이러한 기능은
              캠핑뿐만 아니라 가정 요리에서도 높은 만족도를 제공합니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/micro-dutch-4-pc.webp"
                alt="마이크로 더치"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              출시 이후 마이크로 더치는 디자인의 큰 변화를 주지 않고도 꾸준히
              사랑받고 있습니다. 세부적인 사양만 개선하며 진화를 거듭해온
              마이크로 더치는 캠핑과 일상에서 모두 사용 가능한 실용성과 감성을
              담아낸 제품으로 평가받고 있습니다. 특히 작은 사이즈와 간편한
              사용법은 요리를 즐기는 새로운 방식을 제안하며 꾸준히 인기를
              이어가고 있습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/micro-dutch-5-pc.webp"
                alt="마이크로 더치"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              마이크로 더치는 캠핑의 낭만과 가정 요리의 편리함을 동시에
              제공하며, 간편한 조리로 다채로운 요리를 완성할 수 있는 매력적인
              제품입니다. 사용자와 함께 진화하며 스노우피크다운 감성을 담은 대표
              아이템으로 자리 잡았습니다.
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

export default MicroDutch;
