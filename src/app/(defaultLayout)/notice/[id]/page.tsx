import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { NoticeLayout } from '@/features/noticeEvent/noticeLayout';
import { NoticeLayoutContentArea } from '@/features/noticeEvent/noticeLayout/NoticeLayoutContentArea.ui';
import { NoticeLayoutSubTitle } from '@/features/noticeEvent/noticeLayout/NoticeLayoutSubTitle.ui';
import { NoticeLayoutTitle } from '@/features/noticeEvent/noticeLayout/NoticeLayoutTitle.ui';
import { NoticeLayoutTitleArea } from '@/features/noticeEvent/noticeLayout/NoticeLayoutTitleArea.ui';

import { NoticeBoardDetail } from './_components/noticeBoardDetail';

const noticeDetailData = {
  date: '2024.10.29',
  editorContent: `
    <div class="img">
      <img src="https://placehold.co/1000x800" alt="이미지" class="crop-1000-img" />
    </div>
  `,
  isNotice: true,
  listHref: '#',
  next: {
    href: '#',
    title: '2024 추석 연휴에 따른 스노우피크 스토어 휴무 안내',
  },
  title: '스노우피크 코리아 창립기념일 내부 행사로 인한 스토어 휴무 안내',
};

const NoticeDetailPage = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb
          data={[
            { id: 'Home', label: 'Home', href: '/' },
            {
              id: 'noticeEvent',
              label: '공지&이벤트',
              href: '/',
            },
            {
              id: 'notice',
              label: '공지사항',
              href: '/notice',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="140rem">
        <NoticeLayout>
          <NoticeLayoutTitleArea className="visible-pc">
            <NoticeLayoutTitle>공지&이벤트</NoticeLayoutTitle>
            <NoticeLayoutSubTitle>
              스노우피크의
              <br />
              새로운 소식을 전합니다.
            </NoticeLayoutSubTitle>
          </NoticeLayoutTitleArea>
          <NoticeLayoutContentArea>
            <NoticeBoardDetail data={noticeDetailData} />
          </NoticeLayoutContentArea>
        </NoticeLayout>
      </MainContainer>
    </Main>
  );
};

export default NoticeDetailPage;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
