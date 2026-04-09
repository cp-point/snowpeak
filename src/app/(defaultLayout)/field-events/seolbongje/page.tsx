'use client';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { FieldEventsAttendance } from '@/features/fieldEvents/fieldEventsAttendance';
import { Paragraph } from '@/components/typography/paragraph';
import { useBreakpoint } from '@/libs/mediaQuery';

import { FieldSketch } from './_components/fieldSketch';
import { PageHeader } from './_components/pageHeader';
import { PageHeaderLeft } from './_components/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from './_components/pageHeader/PageHeaderTitle.ui';
import { SeolbongjeList } from './_components/seolbonjeList';
import { TopAreaBanner } from './_components/topAreaBanner/TopAreaBanner.ui';
import { TopAreaBreadcrumb } from './_components/topAreaBanner/TopAreaBreadcrumb.ui';
import { VisualTopArea } from './_components/visualTopArea';

const breadcrumb = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Field Event', label: 'Field Event', href: '#' },
  {
    id: '설봉제',
    label: '설봉제',
    href: '#',
  },
];

const Seolbongje = () => {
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
            <PageHeaderTitle size={2}>설봉제</PageHeaderTitle>
            <Paragraph
              size={isPc ? 5 : 3}
              style={{ color: '#fff', marginTop: '1.2rem' }}
            >
              雪峰祭
            </Paragraph>
          </PageHeaderLeft>
        </PageHeader>
        <TopAreaBanner
          src="/img/fieldEvents/seolbongje-banner-pc.webp"
          alt="camp banner"
          width={4328}
          height={2160}
        />
      </MainContainer>
      <VisualTopArea />
      <SeolbongjeList />
      <FieldSketch />
      <FieldEventsAttendance />
    </Main>
  );
};

export default Seolbongje;
