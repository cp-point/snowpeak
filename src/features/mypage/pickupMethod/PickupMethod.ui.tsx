'use client';

import {
  OnlineTableListCell,
  OnlineTableListTitle,
} from '@/features/mypage/onlineTableList';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';
import styles from './PickupMethod.module.scss';

export const PickupMethod = () => {
  return (
    <>
      <MypageContentHeader className={styles['content-header']}>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>
            상품 회수 방법
          </MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <TableList
        columns="10rem 10rem 20rem 30rem auto"
        className={styles['table-list']}
      >
        <TableListHeader>
          <TableListRow>
            <TableListCell>구분</TableListCell>
            <TableListCell>이름</TableListCell>
            <TableListCell>연락처</TableListCell>
            <TableListCell>주소</TableListCell>
            <TableListCell>배송 메세지</TableListCell>
          </TableListRow>
        </TableListHeader>
        <TableListBody>
          <TableListRow className={styles.padding}>
            <OnlineTableListTitle>회수지</OnlineTableListTitle>
            <OnlineTableListCell>홍성희</OnlineTableListCell>
            <OnlineTableListCell>010-1234-5678</OnlineTableListCell>
            <OnlineTableListCell>
              서울 서초구 방배천로 118 1층
            </OnlineTableListCell>
            <OnlineTableListCell>-</OnlineTableListCell>
          </TableListRow>
          <TableListRow className={styles.padding}>
            <OnlineTableListTitle>회수지</OnlineTableListTitle>
            <OnlineTableListCell>홍성희</OnlineTableListCell>
            <OnlineTableListCell>010-1234-5678</OnlineTableListCell>
            <OnlineTableListCell>
              서울 서초구 방배천로 118 1층
            </OnlineTableListCell>
            <OnlineTableListCell>
              부재 시 경비실에 맡겨주세요
            </OnlineTableListCell>
          </TableListRow>
        </TableListBody>
      </TableList>
    </>
  );
};
