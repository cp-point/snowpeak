import clsx from 'clsx';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';

import styles from './page.module.scss';
import { CampSearch } from './_components/campSearch';
import { CampStyle } from './_components/campStyle';
import { ReservationList } from './_components/reservationList';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '/' },
  { id: 'Campfield', label: 'Campfield', href: '/' },
  { id: 'CampfieldIntro', label: '캠프필드 소개', href: '/' },
];

const Camps = () => {
  return (
    <Main className={styles['camps-wrap']}>
      <TopArea className={styles['top-area']}>
        <TopAreaBreadcrumb
          className={styles.breadcrumb}
          data={breadcrumbData}
        />
      </TopArea>
      <div className={styles.intro}>
        <div className={styles['intro-wrap']}>
          <PageHeader style={{ marginTop: 0 }}>
            <PageHeaderLeft>
              <h2 className={styles['page-header-title']}>캠프필드 예약</h2>
            </PageHeaderLeft>
          </PageHeader>
          <CampSearch />
        </div>
      </div>
      <MainContainer className={clsx(styles.container)}>
        <EmptyPlaceholder className={styles['empty-camps-placeholder']}>
          <EmptyPlaceholderWarningIcon />
          <EmptyPlaceholderDescription>
            입력한 조건으로 현재 예약할 수 있는 캠핑이 없습니다.
            <br />
            예약 일정과 인원수를 조정하여 다시 조회해 주세요.
            <br />
            <span className={styles.txt}>
              ※ 쥬바코 예약은 최소 2박부터 이용 가능합니다.
            </span>
          </EmptyPlaceholderDescription>
        </EmptyPlaceholder>

        <EmptyPlaceholder className={styles['empty-camps-placeholder']}>
          <EmptyPlaceholderWarningIcon />
          <EmptyPlaceholderDescription>
            현재 예약 가능한 캠핑이 없습니다.
            <br />
            다양한 캠핑 경험을 위해 준비 중이니 조금만 기다려 주세요.
          </EmptyPlaceholderDescription>
        </EmptyPlaceholder>

        <CampStyle />
        <ReservationList />
      </MainContainer>
    </Main>
  );
};

export default Camps;
