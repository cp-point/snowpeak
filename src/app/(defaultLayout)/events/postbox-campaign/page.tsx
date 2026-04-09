import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { NoticeLayout } from '@/features/noticeEvent/noticeLayout';
import { NoticeLayoutContentArea } from '@/features/noticeEvent/noticeLayout/NoticeLayoutContentArea.ui';
import { NoticeLayoutSubTitle } from '@/features/noticeEvent/noticeLayout/NoticeLayoutSubTitle.ui';
import { NoticeLayoutTitle } from '@/features/noticeEvent/noticeLayout/NoticeLayoutTitle.ui';
import { NoticeLayoutTitleArea } from '@/features/noticeEvent/noticeLayout/NoticeLayoutTitleArea.ui';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';

import { EventBoardDetail } from './_components/eventBoardDetail';

const eventDetailData = {
  date: '2025.07.07 00:00 ~ 2025.07.11 23:59',
  editorContent: '',
  listHref: '#',
  next: {
    href: '#',
    title: '[스노우피크 우체통 캠페인] 느린 편지처럼, 추억을 전하세요.',
  },
  title: '[스노우피크 우체통 캠페인] 느린 편지처럼, 추억을 전하세요.',
};

const EventDetailPage = () => {
  return (
    <>
      <Main>
        <TopArea>
          <TopAreaBreadcrumb
            data={[
              { id: 'Home', label: 'Home', href: '/' },
              {
                id: 'notice&event',
                label: '공지&이벤트',
                href: '/',
              },
              {
                id: 'event',
                label: '이벤트',
                href: '/',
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
              <EventBoardDetail data={eventDetailData} />
            </NoticeLayoutContentArea>
          </NoticeLayout>
        </MainContainer>
      </Main>

      {/* 사연 내용 입력 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">사연 내용 입력</AlertDialogTitle>
            <AlertDialogDescription>
              사연 내용을 입력해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 사진 첨부 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">사진 첨부</AlertDialogTitle>
            <AlertDialogDescription>
              사진을 첨부해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 체크박스 동의 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">체크박스 동의</AlertDialogTitle>
            <AlertDialogDescription>
              체크박스 동의 시 참여 가능합니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 참여 완료 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">참여 완료</AlertDialogTitle>
            <AlertDialogDescription>
              참여 완료되었습니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default EventDetailPage;
