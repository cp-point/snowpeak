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

const DetachableChopsticks1996 = () => {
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
            <h3 className={styles['head-title']}>분리식 젓가락 / 1996년</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/detachable-chopsticks-1996-product-pc.webp"
            alt="분리식 젓가락 / 1996년"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <p className={styles['list-description']}>
              1995년 개발팀 정기 캠핑에서 젓가락에 대한 토론이 펼쳐졌습니다.
              식사하는데 꼭 필요한 커틀러리, 그중에서도 캠퍼라면 자신만의
              젓가락이 있어야 하지 않을까? 이 토론은 한 개발자에게 불씨가
              되었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/detachable-chopsticks-1996-1-pc.webp"
                alt="분리식 젓가락 / 1996년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              어느 날의 휴일, 플라이 낚시를 즐기다가 식사 때에 맞춰 버너와 솔로
              쿠커를 꺼내 물을 끓였습니다. 집에서 챙겨온 젓가락을 손에 들고 문득
              ‘더 짧은 젓가락이 있으면 휴대하기 쉬운데’ 라고 생각했습니다.
              <br />
              <br />
              젓가락은 길기 때문에 수납이 쉽지 않지만 이를 해결하면 아웃도어용
              젓가락을 개발할 수 있겠다는 실마리를 찾았습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/detachable-chopsticks-1996-2-pc.webp"
                alt="분리식 젓가락 / 1996년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              여러 번 젓가락을 그려보며 분할과 수납 방법을 고민했습니다. 끝이
              가늘고 점점 굵어지는 형상을 스케치하던 중 젓가락을 반으로 나누고,
              손잡이 안에 가는 부분을 수납하는 아이디어를 떠올렸습니다.
              <br />
              <br />
              그러나 이때 중요한 건 위생을 위해 젓가락의 끝이 그립 안쪽에 닿지
              않도록 고정하는 것이었습니다. 나사로 고정해 공중에서 띄우고,
              손잡이의 소재는 스테인리스를 택했습니다. 분리식 젓가락의 기본
              구조가 완성된 순간이었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/detachable-chopsticks-1996-3-pc.webp"
                alt="분리식 젓가락 / 1996년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              다음의 과제는 접합부였습니다. 손이 큰 사람이라면 접합부까지도
              손가락이 닿아 불편할 수 있어 1996년부터 리뉴얼을 반복하며
              미세조정했습니다. 손잡이와 동일한 굵기였던 젓가락 부분이 선단부에
              맞춰 점점 가늘어졌고, 손잡이 파이프는 굴러가지 않도록 둥근
              형태에서 사각형 형태로 바뀌었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/detachable-chopsticks-1996-4-pc.webp"
                alt="분리식 젓가락 / 1996년"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              또한, 한 번 쓰고 버리는 일회용 젓가락이 아닌 필드와 일상에서 모두
              사용할 수 있도록 목에 걸 수 있는 끈을 달았습니다. 1996년 새로운
              카테고리로서 분리식 젓가락이 발매되었고, 세상의 주목을 받기
              시작했습니다. 이후 최대한 짐을 줄이는 백패커들에게 각광받으며
              20년이 지난 지금 스노우피크를 대표하는 기어가 되었습니다.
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

export default DetachableChopsticks1996;
