import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import { Promotion } from './_components/promotion';

const breadcrumb = [
  { id: '1', label: 'Home', href: '/' },
  { id: '2', label: 'Shop', href: '/products/gear' },
  { id: '3', label: '기획전', href: '/promotions' },
];

const Promotions = () => {
  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <PageHeader style={{ marginTop: 0 }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>기획전</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <Promotion />
      </MainContainer>
    </Main>
  );
};

export default Promotions;
