import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Tabs } from '@/components/tabs';
import { TabsContent } from '@/components/tabs/TabsContent.ui';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';

import { AbroadBranch } from './_components/abroadBranch';
import { DomesticBranch } from './_components/domesticBranch';
import { Map } from './_components/map';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: '회사 소개', label: '회사 소개', href: '' },
  { id: '회사 위치', label: '회사 위치', href: '#' },
];

const Recruit = () => {
  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <PageHeader style={{ marginTop: '0.5rem', marginBottom: '4.5rem' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>회사 위치</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <Tabs defaultValue="tab1">
          <TabsList>
            <TabsTrigger value="tab1">
              <span style={{ fontSize: '2rem' }}>국내</span>
            </TabsTrigger>
            <TabsTrigger value="tab2">
              <span style={{ fontSize: '2rem' }}>해외</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <DomesticBranch />
            <Map />
          </TabsContent>
          <TabsContent value="tab2">
            <AbroadBranch />
          </TabsContent>
        </Tabs>
      </MainContainer>
    </Main>
  );
};

export default Recruit;
