'use client';

import { useState } from 'react';
import clsx from 'clsx';

import { CampImageBannerSlider } from '@/app/(defaultLayout)/campfield/camps/_components/campImageBannerSlider';
import { CampDetailDialog } from '@/features/campfield/campDetailDialog';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { Button } from '@/components/buttons/button';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { PetIcon } from '@/components/icons';
// import { TooltipTitle } from '@/components/tooltip/TooltipTitle.ui';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ReservationItem.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';

const campDetailDialogData = {
  title:
    '캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A ',
  editorContent: 'HTML 에디터 컨텐츠',
  member: { label: '기준인원', txt: '성인 2명, 아동 1명' },
  withPet: { label: '반려견 동반 가능 여부', txt: '반려견 동반 가능' },
  checkIn: { label: '체크인', txt: '14:00 ~ 17:00' },
  checkOut: { label: '체크아웃', txt: '11:00' },
  mapImage: {
    src: '/@dummy/img/camp-1-info.webp',
    alt: '캠핑 A 시설 안내',
  },
};

export interface Img {
  id: string;
  src: string;
}

export interface ReservationItem {
  id: string;
  title: string;
  desc: string;
  href: Route;
  member: { label: string; txt: string };
  withPet: { label: string; txt: string };
  checkIn: { label: string; txt: string };
  checkOut: { label: string; txt: string };
  price: {
    day: string;
    number: number;
    unit: string;
  };
  imgs: Img[];
}

export interface ReservationItemProps extends ComponentPropsWithRef<'div'> {
  data: ReservationItem;
}

export const ReservationItem = ({
  data,
  className,
  ...rest
}: ReservationItemProps) => {
  const isPc = useBreakpoint('pc');
  const [isOpenCampDetailDialog, setIsOpenCampDetailDialog] = useState(false);

  return (
    <>
      <div className={clsx(styles['camp-item'], className)} {...rest}>
        <div className={styles['item-img']}>
          <CampImageBannerSlider slides={data.imgs} />
        </div>
        <div className={styles['item-info']}>
          <span className={styles['item-title']}>{data.title}</span>
          <div className={styles['item-desc']}>{data.desc}</div>

          <div className={styles['item-guide']}>
            <dl className={clsx(styles.info, styles.standard)}>
              <dt>{data.member.label}</dt>
              <dd>{data.member.txt}</dd>
            </dl>
            <dl className={styles.info}>
              <dt>
                <span className="hide">{data.withPet.label}</span>
                <PetIcon />
              </dt>
              <dd>{data.withPet.txt}</dd>
            </dl>
          </div>
          <div className={styles['item-price']}>
            <span className={styles.day}>{data.price.day}</span>
            <span className={styles.number}>
              {data.price.number.toLocaleString()}
              <em className={styles.unit}>{data.price.unit}</em>
            </span>
          </div>
          <div className={styles['item-btn-group']}>
            <Anchor
              href={data.href}
              className={styles['btn-item']}
              size={isPc ? 'medium' : 'small'}
            >
              예약하기
            </Anchor>
            <Button
              className={styles['btn-item']}
              size={isPc ? 'medium' : 'small'}
              variant="outline"
              onClick={() => {
                setIsOpenCampDetailDialog(true);
              }}
            >
              자세히 보기
            </Button>
          </div>
        </div>
      </div>

      {/* 사이트 정보 모달 */}
      <CampDetailDialog
        open={isOpenCampDetailDialog}
        onOpenChange={setIsOpenCampDetailDialog}
        data={campDetailDialogData}
      />

      {/* 알럿모달 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogDescription>
              이미 선택하신 날짜에 예약 내역이 있어 추가 예약을 할 수 없습니다.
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
