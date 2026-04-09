'use client';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { FieldEventsAttendance } from '@/features/fieldEvents/fieldEventsAttendance';
import { Paragraph } from '@/components/typography/paragraph';
import { useBreakpoint } from '@/libs/mediaQuery';

import { FieldSketch } from './_components/fieldSketch';
import { JoinCamp } from './_components/joinCamp';
import { PageHeader } from './_components/pageHeader';
import { PageHeaderLeft } from './_components/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from './_components/pageHeader/PageHeaderTitle.ui';
import { VisualTopArea } from './_components/visualTopArea';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Field Event', label: 'Field Event', href: '#' },
  {
    id: '로열 인게이지먼트',
    label: '로열 인게이지먼트',
    href: '#',
  },
];

const LoyalEngagement = () => {
  const isPc = useBreakpoint('pc');

  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>로열 인게이지먼트</PageHeaderTitle>
            <Paragraph size={isPc ? 5 : 3} style={{ marginTop: '2rem' }}>
              Loyal Engagement
            </Paragraph>
          </PageHeaderLeft>
        </PageHeader>
      </MainContainer>
      <VisualTopArea />
      <JoinCamp />
      <FieldSketch />
      <FieldEventsAttendance />
    </Main>
  );
};

export default LoyalEngagement;
