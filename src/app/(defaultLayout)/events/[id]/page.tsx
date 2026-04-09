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
import { AlertDialogCancel } from '@/components/alertDialog/AlertDialogCancel.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';

import { EventBoardDetail } from './_components/eventBoardDetail';

const eventDetailData = {
  date: '2024-10-29 ~ 2024-12.31',
  editorContent: `
    <div class="img">
      <img src="https://placehold.co/1000x800" alt="이미지" class="crop-1000-img" />
    </div>
  `,
  listHref: '#',
  next: {
    href: '#',
    title: '유저서비스 로우체어쇼트 시트교체 이벤트 안내',
  },
  title: '유저서비스 로우체어쇼트 시트교체 이벤트 안내',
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

      {/* 접수 미대상자 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">접수 미대상자</AlertDialogTitle>
            <AlertDialogDescription>
              접수 대상이 아닙니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 이벤트 중복 접수 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              이벤트 중복 접수
            </AlertDialogTitle>
            <AlertDialogDescription>
              이미 접수한 이벤트입니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 최소 인원 미달 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">최소 인원 미달</AlertDialogTitle>
            <AlertDialogDescription>
              참여인원은 최소 1명 이상
              <br />
              입력해야 합니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 최대 인원 초과 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">최대 인원 초과</AlertDialogTitle>
            <AlertDialogDescription>
              추가할 수 있는 최대 인원 수를
              <br />
              초과하였습니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 접수 완료 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">접수 완료</AlertDialogTitle>
            <AlertDialogDescription>접수되었습니다.</AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 이름 입력 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">이름 입력</AlertDialogTitle>
            <AlertDialogDescription>
              이름을 입력해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 인원별 유형 선택 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              인원별 유형 선택
            </AlertDialogTitle>
            <AlertDialogDescription>
              인원별 유형을 선택해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 이벤트 접수 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">이벤트 접수</AlertDialogTitle>
            <AlertDialogDescription>
              이번 봄, 즐거운 캠핑을 위한 선물!
              <br />
              Limited Gift
              <br />
              <br />
              이벤트에 접수하시겠습니까?
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogCancel asChild>
              <Button color="gray">취소</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 접수 마감 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">접수 마감</AlertDialogTitle>
            <AlertDialogDescription>
              이미 접수가 마감되었습니다.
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

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
