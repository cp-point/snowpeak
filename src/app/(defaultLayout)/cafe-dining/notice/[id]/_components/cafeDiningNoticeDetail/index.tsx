import { BoardDetail } from '@/components/board/boardDetail';

const data = {
  title:
    '[Snow Peak Cafe]  스노우피크 코리아 창립기념일 내부 행사로 인한 카페 휴무 안내',
  date: '2024.10.29',
  listHref: '#',
  editorContent: '<div>에디터 영역</div>',
  next: {
    title: '2024 추석 연휴에 따른 스노우피크 스토어 휴무 안내',
    href: '#',
  },
};

export const CafeDiningNoticeDetail = () => {
  return <BoardDetail data={data} />;
};
