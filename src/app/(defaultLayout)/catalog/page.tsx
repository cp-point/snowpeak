import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import { CatalogList } from './_components/catalogList';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '/' },
  { id: 'Shop', label: 'Shop', href: '/shop' },
  { id: '카달로그', label: '카달로그', href: '/catalog' },
];

const Catalog = () => {
  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>카달로그</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <CatalogList />
      </MainContainer>
    </Main>
  );
};

export default Catalog;
