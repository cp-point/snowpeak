import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import { CafeDiningNoticeDetail } from './_components/cafeDiningNoticeDetail';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '/' },
  { id: 'Cafe&Dining', label: 'Cafe&Dining', href: '/cafe-dining' },
];

const NoticeDetail = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb data={breadcrumbData} />
      </TopArea>
      <MainContainer>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>Cafe&Dining</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <CafeDiningNoticeDetail />
      </MainContainer>
    </Main>
  );
};

export default NoticeDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
