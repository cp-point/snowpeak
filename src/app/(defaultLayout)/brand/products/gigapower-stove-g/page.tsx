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

const oneActionTable = () => {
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
            <h3 className={styles['head-title']}>기가파워 스토브 G</h3>
          </div>
        </MainContainer>

        <div className={styles.product}>
          <Image
            width={1920}
            height={1280}
            src="/img/brand/products/gigapower-stove-g-product-pc.webp"
            alt="기가파워 스토브 G"
            sizes="(max-width: 1200px) 100vw, 1920px"
          />
        </div>

        <MainContainer maxWidth="140rem">
          <div className={styles.list}>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/gigapower-stove-g-1-pc.webp"
                alt="기가파워 스토브 G"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              스노우피크의 첫 연소 장비로서, 1998년에 출시된 기가파워 스토브 G는
              ‘세계에서 가장 작고, 가장 가볍고, 가장 콤팩트한’ 타이틀을 획득하며
              1999년에는 EDITOR’S CHOICE 상을 수상했습니다. 또한 2015년에는 5년
              이상 최고의 성능을 유지한 아이템에 수여되는 미국 아웃도어 전문
              잡지 백패커의 특별한 상인 EDITOR’S CHOICE GOLD 2015를
              수상했습니다. 누구나 쉽게 사용할 수 있고, 신뢰할 수 있는 성능과
              내구성, 그리고 기능미를 갖춘 기가파워 스토브 G는 지금도 전 세계
              사용자들에게 사랑받고 있는 스노우피크의 명작입니다. 이번에는
              기가파워 스토브 G가 탄생한 배경에 숨겨진 열정적인 이야기를
              소개합니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/gigapower-stove-g-2-pc.webp"
                alt="기가파워 스토브 G"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              “처음 텐트에서 잤을 때와 마찬가지로, 처음 산 스토브로 커피를 끓여
              마셨을 때의 감동은 잊을 수 없습니다. ” 현 회장 야마이 토오루의
              오랜 생각을 이어 받아, 오리지널 연소 장비를 개발하기 시작한 것은
              1996년이었습니다. 당시 스노우피크에게 연소 장비 설계는 미지의
              영역이었습니다. 또한 해외에서는 백패커용 연소 장비의 역사가 길어,
              명품으로 불리는 제품들이 이미 많았기 때문에, 그 당시 일본
              제조업체가 새로운 제품을 개발하는 전례는 없었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/gigapower-stove-g-3-pc.webp"
                alt="기가파워 스토브 G"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              “어차피 만드는 거라면 세계에서 가장 작고 가장 가벼운 것을 만들고
              싶다.”
              <br />
              “갖고 있는 것조차 잊을 만큼 가볍고, 가슴 포켓에 들어갈 정도로 작은
              스토브가 필요하다.”
              <br />
              <br />
              이는 단순히 경량화 경쟁에서 이기겠다는 의미가 아니었습니다.
              백패커는 극한까지 짐을 줄이기 위해 많은 노력을 기울입니다. 개발자
              역시 백패커로서, 절대 양보할 수 없는 신념이었습니다.
              <br />
              <br />
              모방이 아닌, 항상 새로운 제안을 해온 스노우피크의 개발자로서
              자존심을 건 도전이 조용히 시작되었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/gigapower-stove-g-4-pc.webp"
                alt="기가파워 스토브 G"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              스토브 개발은 사내에서도 극비리에 진행되었습니다. 전체를 파악하고
              있던 사람은 사장 포함 3명뿐이었습니다. 개발자는 직원들이 퇴근한 후
              개발실에 틀어박혀, 다른 스토브를 여러 개 분해하여 그 구조를 깊이
              파헤쳤습니다. 프로토타입을 만들고, 여러 번 실험에서 실패했습니다.
              더욱이 엄격한 가스 검사 기준을 통과해야만 했습니다. 매일 밤을
              새워가며 검증을 계속했습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/gigapower-stove-g-5-pc.webp"
                alt="기가파워 스토브 G"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              점화하려면 혼합관 안에서 분출되는 가스와 공기를 일정량 혼합할
              필요가 있습니다. 이를 위해서는 혼합관에 일정한 공간을 확보하는
              방법이 일반적이었습니다.
              <br />
              <br />
              그러나 기가파워 스토브의 혼합관은 매우 짧았습니다. 보통 이렇게
              짧으면 가스와 공기가 섞이지 않아 점화되지 않습니다.
              <br />
              <br />
              그래서 분출되는 가스의 끝에 컵 모양의 반구형 부품을 개발해
              부착했습니다. 가스는 한 번 반구형 컵에 부딪혀 돌아가면서 복잡한
              흐름을 만들었습니다. 그로 인해 가스와 공기가 혼합되는 거리와
              시간을 확보할 수 있었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/gigapower-stove-g-6-pc.webp"
                alt="기가파워 스토브 G"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              불면불휴의 개발 프로젝트에서 세계를 놀라게 한 기능(특허 취득)이
              탄생한 순간이었습니다. 마침내 완성된 기가파워 스토브 G는 1998년
              봄에 출시되었습니다. 세계에서 가장 작고, 가장 가볍고, 가장
              콤팩트함을 실현한 기가파워 스토브 G에 대한 일본 내 사용자들의
              평가는 예상을 뛰어넘는 것이었습니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/gigapower-stove-g-7-pc.webp"
                alt="기가파워 스토브 G"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              “이제 이 스토브를 본고장 미국에서 시험해보고 싶다.”
              <br />
              <br />
              일본에서의 높은 평가에 힘입어 1998년 8월에는 어려운 출품 교섭 끝에
              미국에서 열린 OR 쇼에 참가하게 되었습니다. 스노우피크에 주어진
              부스는 1미터도 안 되는 공간이었습니다. 하지만 이 OR 쇼에서
              기가파워 스토브 G는 화려한 데뷔를 이루게 됩니다.
            </p>
            <div className={styles['list-image']}>
              <Image
                width={1200}
                height={800}
                src="/img/brand/products/gigapower-stove-g-8-pc.webp"
                alt="기가파워 스토브 G"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            <p className={styles['list-description']}>
              OR 쇼 주최 측이 행사 중 발행한 신문에서 “이번 쇼에서 가장 화제가
              된 제품”으로 기가파워 스토브가 소개되었습니다. 그 후 스노우피크의
              전시 부스에 전 세계의 상점, 바이어, 언론 관계자들이 몰려들었고,
              전시된 제품을 보고 많은 이들이 입을 모아 말했습니다.
              <br />
              <br />
              “미니어처는 됐으니, 빨리 실물을 보여줘.” 그들은 눈앞의 것을
              미니어처라고 생각했으나 불이 붙는 순간 말을 잃었습니다. 그들의
              첫마디는 “믿을 수 없을 만큼 가볍고 작다.”였습니다.
              <br />
              <br />그 모습을 본 현지의 스노우피크 스태프는 기가파워 스토브의
              제품 가치가 매우 높다는 것을 재확인하지 않을 수 없었습니다. 이는
              스노우피크에 큰 자신감을 주었고, 제품 개발의 중요성을 새롭게 느낀
              사건이기도 했습니다.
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

export default oneActionTable;
