'use client';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { FieldEventsAttendance } from '@/features/fieldEvents/fieldEventsAttendance';
import { Paragraph } from '@/components/typography/paragraph';
import { useBreakpoint } from '@/libs/mediaQuery';

import { CommunityArea } from './_components/communityArea';
import { FieldSketch } from './_components/fieldSketch';
import { JoinCamp } from './_components/joinCamp';
import { LocalProject } from './_components/localProject';
import { PageHeader } from './_components/pageHeader';
import { PageHeaderLeft } from './_components/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from './_components/pageHeader/PageHeaderTitle.ui';
import { TopAreaBanner } from './_components/topAreaBanner/TopAreaBanner.ui';
import { TopAreaBreadcrumb } from './_components/topAreaBanner/TopAreaBreadcrumb.ui';
import { VisualTopArea } from './_components/visualTopArea';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Field Event', label: 'Field Event', href: '#' },
  {
    id: '스노우피크 웨이 프리미엄',
    label: '스노우피크 웨이 프리미엄',
    href: '#',
  },
];

const SnowpeakWayPremium = () => {
  const isPc = useBreakpoint('pc');
  return (
    <Main>
      <MainContainer>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumb} />
        </TopArea>
        <PageHeader
          style={{
            position: 'absolute',
            zIndex: '9999',
          }}
        >
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>스노우피크 웨이 프리미엄</PageHeaderTitle>
            <Paragraph size={isPc ? 5 : 3} style={{ color: '#fff' }}>
              Snow Peak Way Premium
            </Paragraph>
          </PageHeaderLeft>
        </PageHeader>
        <TopAreaBanner
          src="/img/fieldEvents/snowpeak-premium-pc.webp"
          alt="camp banner"
          width={2049}
          height={1152}
        />
      </MainContainer>
      <VisualTopArea />
      <JoinCamp />
      <CommunityArea />
      <LocalProject />
      <FieldSketch />
      <FieldEventsAttendance />
    </Main>
  );
};

export default SnowpeakWayPremium;
