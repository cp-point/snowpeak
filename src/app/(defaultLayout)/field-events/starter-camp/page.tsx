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
  { id: '스타터 캠프', label: '스타터 캠프', href: '#' },
];

const StarterCamp = () => {
  const isPc = useBreakpoint('pc');

  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2} style={{ fontWeight: '300' }}>
              스타터 캠프
            </PageHeaderTitle>
            <Paragraph
              size={isPc ? 5 : 3}
              style={{
                marginTop: '2.5rem',
                letterSpacing: '-.05rem',
                marginBottom: '0',
                fontWeight: '300',
              }}
            >
              Starter Camp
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

export default StarterCamp;
