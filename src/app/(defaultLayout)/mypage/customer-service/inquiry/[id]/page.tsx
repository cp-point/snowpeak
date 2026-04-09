import { InquiryBoardDetail } from '@/features/mypage/inquiryBoardDetail';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';

const InquiryDetail = () => {
  return (
    <>
      <SidebarLayout>
        <InquiryBoardDetail
          data={{
            date: '2024.10.29',
            editorContent: '<div>에디터 영역</div>',
            replyContent: '<div>답변 내용</div>',
            attachments: [
              {
                filename: '현재포인트캡처1.png',
                url: '/',
              },
              {
                filename: '현재포인트캡처1234567891012.png',
                url: '/',
              },
              {
                filename: '현재포인트캡처12345878.png',
                url: '/',
              },
            ],
            replyAttachments: [
              {
                filename: '현재포인트캡처1.png',
                url: '/',
              },
              {
                filename: '현재포인트캡처1234567891012.png',
                url: '/',
              },
              {
                filename: '현재포인트캡처12345878.png',
                url: '/',
              },
            ],
            isNotice: true,
            listHref: '#',
            next: {
              href: '#',
              title: '2024 추석 연휴에 따른 스노우피크 스토어 휴무 안내',
            },
            title: '포인트 관련 문의드립니다.',
            sub: '포인트 조회',
          }}
        />
      </SidebarLayout>
    </>
  );
};

export default InquiryDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
