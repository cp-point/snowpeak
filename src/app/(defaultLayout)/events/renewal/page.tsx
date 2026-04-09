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
    title: '[출석체크] 리뉴얼 기념 감사 이벤트',
  },
  title: '[출석체크] 리뉴얼 기념 감사 이벤트',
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

      {/* 출석 완료 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">출석 완료</AlertDialogTitle>
            <AlertDialogDescription>
              출석 완료!
              <br />
              포인트는 추후 순차적으로 지급될 예정입니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 중복 출석체크 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">중복 출석체크</AlertDialogTitle>
            <AlertDialogDescription>
              이미 출석체크가 완료되었습니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 이벤트 기간 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">이벤트 기간</AlertDialogTitle>
            <AlertDialogDescription>
              이벤트 기간이 아닙니다.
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
