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
  { id: '스노우피크 웨이', label: '스노우피크 웨이', href: '#' },
];

const SnowpeakWay = () => {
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
            <PageHeaderTitle size={2} style={{ margin: '0' }}>
              스노우피크 웨이
            </PageHeaderTitle>
            <Paragraph
              size={isPc ? 5 : 3}
              style={{ color: '#fff', marginTop: '2.5rem' }}
            >
              Snow Peak Way
            </Paragraph>
          </PageHeaderLeft>
        </PageHeader>
        <TopAreaBanner
          src="/img/fieldEvents/snowpeak-way-pc.webp"
          alt="camp banner"
          width={4328}
          height={2160}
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

export default SnowpeakWay;
