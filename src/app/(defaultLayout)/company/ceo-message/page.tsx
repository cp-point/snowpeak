'use client';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import { CeoMessageContent } from './_components/ceoMessageContent';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: '회사 소개', label: '회사 소개', href: '' },
  { id: 'CEO 인사말', label: 'CEO 인사말', href: '#' },
];

const CeoMessage = () => {
  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>CEO 인사말</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <CeoMessageContent />
      </MainContainer>
    </Main>
  );
};

export default CeoMessage;
