'use client';

import { useState } from 'react';
import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import { EventApplyDialog } from '../eventApplyDialog/EventApplyDialog.ui';
import styles from './PostboxCampaignEvent.module.scss';

export const PostboxCampaignEvent = () => {
  const isPc = useBreakpoint('pc');
  const [isOpenApplyDialog, setIsOpenApplyDialog] = useState(false);

  return (
    <div className={styles.container}>
      <Image
        src={
          isPc
            ? '/img/events/postboxCampaignEvent-01-pc.webp'
            : '/img/events/postboxCampaignEvent-01.webp'
        }
        alt="스노우피크 우체통 캠페인 이미지 01"
        width={isPc ? 2000 : 686}
        height={isPc ? 7306 : 3225}
      />
      <div className={styles['img-wrap']}>
        <Image
          src={
            isPc
              ? '/img/events/postboxCampaignEvent-02-pc.webp'
              : '/img/events/postboxCampaignEvent-02.webp'
          }
          alt="스노우피크 우체통 캠페인 이미지 02"
          width={isPc ? 2000 : 686}
          height={isPc ? 100 : 81}
        />
        <button
          className={styles['apply-btn']}
          onClick={() => {
            setIsOpenApplyDialog(true);
          }}
        >
          <span className="hide">참여하기 버튼</span>
        </button>
      </div>
      <Image
        src={
          isPc
            ? '/img/events/postboxCampaignEvent-03-pc.webp'
            : '/img/events/postboxCampaignEvent-03.webp'
        }
        alt="스노우피크 우체통 캠페인 이미지 03"
        width={isPc ? 2000 : 686}
        height={isPc ? 702 : 462}
      />

      {/* 이벤트 참여하기 모달 */}
      <EventApplyDialog
        isOpen={isOpenApplyDialog}
        onOpenChange={setIsOpenApplyDialog}
      />
    </div>
  );
};
