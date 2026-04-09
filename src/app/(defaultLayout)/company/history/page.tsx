import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import styles from './page.module.scss';
import { HistoryContent } from './_components/historyContent';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: '회사 소개', label: '회사 소개', href: '' },
  { id: '연혁', label: '연혁', href: '#' },
];

const History = () => {
  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <Main className={styles.main}>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <MainContainer maxWidth="100vw">
          <PageHeader
            style={{
              margin: '0 auto 6rem',
              maxWidth: '140rem',
              padding: '0 var(--main-padding-inline)',
            }}
          >
            <PageHeaderLeft>
              <PageHeaderTitle size={2}>연혁</PageHeaderTitle>
            </PageHeaderLeft>
          </PageHeader>
          <HistoryContent />
        </MainContainer>
      </Main>
    </div>
  );
};

export default History;
