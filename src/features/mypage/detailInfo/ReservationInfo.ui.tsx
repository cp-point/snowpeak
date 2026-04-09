'use client';

import { useState } from 'react';

import { ShareDialog } from '@/features/common/shareDialog';
import { IconButton } from '@/components/buttons/iconButton';
import { ShareIcon } from '@/components/icons';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';
import { MypageContentHeaderRight } from '../mypageContentHeader/MypageContentHeaderRight.ui';
import { ReservationInfoList } from '../reservationInfoList';
import styles from './ReservationInfo.module.scss';

const infoItems = [
  { label: '예약번호', value: '20241113173557173148695' },
  { label: '예약일자', value: '2024.11.18' },
  { label: '방문기간', value: '2024.11.21~2024.11.22(1박)' },
  {
    label: '체크인/체크아웃',
    value: '14:00~17:00 / 10:00',
  },
  {
    label: '주소',
    value: '경기 용인시 처인구 포곡읍 에버랜드로 388 에버랜드 캠프필드',
  },
];

interface ShareProps {
  shareLabel?: string;
}

export const DetailInfo = ({ shareLabel }: ShareProps) => {
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  return (
    <div style={{ marginTop: '6rem' }}>
      <MypageContentHeader>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>예약 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
        {shareLabel && (
          <MypageContentHeaderRight className={styles.right}>
            <button
              className={styles['text-share']}
              onClick={() => {
                setIsShareDialogOpen(true);
              }}
            >
              {shareLabel}
            </button>
            <ShareDialog
              open={isShareDialogOpen}
              onOpenChange={open => {
                setIsShareDialogOpen(open);
              }}
            >
              <IconButton
                size={{
                  mob: '2.4rem',
                  pc: '3.6rem',
                }}
              >
                <ShareIcon />
              </IconButton>
            </ShareDialog>
          </MypageContentHeaderRight>
        )}
      </MypageContentHeader>
      <ReservationInfoList
        className={styles['info-list']}
        columns={1}
        labelWidth="14.8rem"
        items={infoItems}
      />
    </div>
  );
};
