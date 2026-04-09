'use client';

import { useState } from 'react';
import clsx from 'clsx';

import { CampfieldCalendarDialog } from '@/app/(defaultLayout)/campfield/camps/_components/campfieldCalendarDialog';
import { CampfieldMemberDialog } from '@/app/(defaultLayout)/campfield/camps/_components/campfieldMemberDialog';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { Button } from '@/components/buttons/button';
import { TextField } from '@/components/inputs/textField';

import styles from './CampSearch.module.scss';

export const CampSearch = () => {
  const [openCalendar, setOpenCalendar] = useState(false);
  const [openMember, setOpenMember] = useState(false);

  return (
    <>
      <div className={styles['camp-search-wrap']}>
        <div className={styles['camp-search-form']}>
          <div className={styles['search-row']}>
            <label htmlFor="date">이용일정</label>
            <TextField
              id="date"
              name="date"
              block
              className={styles['search-input']}
              placeholder="날짜를 선택해 주세요"
              readOnly
              onClick={() => {
                setOpenCalendar(true);
              }}
            />
          </div>
          <div
            className={clsx(
              styles['search-row'],
              styles['no-line'],
              styles.visitors,
            )}
          >
            <label htmlFor="member">방문인원</label>
            <TextField
              id="member"
              name="member"
              block
              className={styles['search-input']}
              placeholder="방문 인원을 선택해 주세요"
              readOnly
              onClick={() => {
                setOpenMember(true);
              }}
            />
          </div>
          <Button size="large" className={styles['btn-search']}>
            조회
          </Button>
        </div>
      </div>

      {/* 이용일정 모달 */}
      <CampfieldCalendarDialog
        open={openCalendar}
        onOpenChange={() => {
          setOpenCalendar(false);
        }}
      />

      {/* 이용인원 모달 */}
      <CampfieldMemberDialog
        open={openMember}
        onOpenChange={() => {
          setOpenMember(false);
        }}
      />

      {/* 알럿모달 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogDescription>
              체크아웃 날짜를 선택해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 알럿모달 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogDescription>
              방문 일정과 인원을 선택해 주세요.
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
