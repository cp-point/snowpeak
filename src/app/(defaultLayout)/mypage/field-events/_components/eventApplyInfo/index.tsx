import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { InfoList } from '@/components/list/infoList';

import styles from './EventApplyInfo.module.scss';

export const EventApplyInfo = ({ applyStatus }: { applyStatus?: string }) => {
  const infoItems = [
    { label: '신청일시', value: '2024.10.27 09:00' },
    {
      label: '진행 상태',
      value: applyStatus,
    },
  ];

  return (
    <>
      <MypageContentHeader className={styles['content-header']}>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>
            사전 접수 내역
          </MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <InfoList
        className={styles['info-list']}
        columns={1}
        labelWidth="12.8rem"
        items={infoItems}
      />
    </>
  );
};
