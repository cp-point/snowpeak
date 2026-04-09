import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import { NoticeDetail } from './_components/noticeDetail';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '#' },
  { id: 'Campfield', label: 'Campfield', href: '#' },
  { id: 'CampfieldIntro', label: '캠프필드 소개', href: '#' },
];

const dummyContent = '<div>에디터 영역</div>';

const data = {
  title:
    '[Campfield]  스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
  date: '2024.10.29',
  listHref: '#',
  next: {
    title: '하남 스노우피크 카페 신메뉴 브런치 소개',
    href: '#',
  },
  editorContent: dummyContent,
};

const CampfieldNoticeDetail = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb data={breadcrumbData} />
      </TopArea>
      <MainContainer>
        <PageHeader>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>캠프필드 소개</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <NoticeDetail data={data} />
      </MainContainer>
    </Main>
  );
};

export default CampfieldNoticeDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
